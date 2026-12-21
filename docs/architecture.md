# System Architecture — StackPlus Web Core

This document describes the **actual implemented architecture** of `stackplustudio-web-core`.

StackPlus Web Core is a **modular monolith** organized as a **pnpm + Turborepo** monorepo, designed to serve as the reusable master template for independent StackPlus Studio products (HRIS, POS, LMS, ERP, e-commerce, and custom web applications) without Docker or unnecessary distributed infrastructure.

---

## 1. High-Level System Architecture

```mermaid
flowchart LR
    Browser["Browser / User"]
    Web["apps/web (Next.js 16 App Router)"]
    Api["apps/api (NestJS 11 REST API)"]
    DbPkg["packages/database (@stackplus/database)"]
    Pg[("PostgreSQL (Local or Hosted Pooler)")]

    Browser -->|"HTTPS / HTML / Assets"| Web
    Browser -->|"REST JSON + Bearer JWT + HttpOnly Cookie"| Api
    Api -->|"Prisma ORM"| DbPkg
    DbPkg -->|"Pooled DATABASE_URL"| Pg
```

**Boundary rule:** `apps/web` has **no** dependency on `@stackplus/database`. All data access goes through the NestJS API via `@/lib/axios`.

---

## 2. Monorepo Dependency Graph

```mermaid
flowchart TD
    Root["stackplustudio-web-core (Turborepo + pnpm)"]
    Web["apps/web"]
    Api["apps/api"]
    Db["packages/database (@stackplus/database)"]
    Perf["perf/k6"]
    Img["image/ (Brand Asset Masters)"]
    Docs["docs/ (Canonical Documentation)"]

    Root --> Web
    Root --> Api
    Root --> Db
    Root --> Perf
    Root --> Img
    Root --> Docs
    Api -->|"workspace:*"| Db
    Img -.->|"synced transparent logos"| Web
```

---

## 3. Authentication & Session Lifecycle

```mermaid
sequenceDiagram
    participant C as Client (apps/web)
    participant A as AuthController / AuthService
    participant DB as PostgreSQL (User & RefreshToken)

    C->>A: POST /auth/login (email, password)
    A->>DB: Find user by email, verify bcrypt hash & isActive
    A->>DB: Store SHA-256 hash of refresh token with familyId
    A-->>C: 200 OK (access_token + HttpOnly refresh_token cookie, path=/auth)

    C->>A: Protected API call (Authorization: Bearer access_token)
    A->>DB: JwtStrategy checks user exists, isActive, loads live role
    A-->>C: Authorized response (or 401/403)

    C->>A: POST /auth/refresh (Origin check + HttpOnly cookie)
    A->>DB: Verify tokenHash, check revokedAt (family reuse detection) & expiresAt
    A->>DB: Transaction: revoke old token, store new rotated token (same familyId)
    A-->>C: 200 OK (new access_token + rotated refresh_token cookie)

    C->>A: POST /auth/logout (Origin check + HttpOnly cookie)
    A->>DB: Revoke all tokens in familyId
    A-->>C: 200 OK (clear refresh_token cookie)
```

---

## 4. API Request Lifecycle

```mermaid
flowchart LR
    Req["Incoming HTTP Request"]
    Helmet["Helmet Security Headers"]
    Cookie["cookie-parser"]
    Cors["CORS Allowlist (FRONTEND_URL)"]
    Throttle["ThrottlerGuard (default / route override)"]
    Pipe["ValidationPipe (whitelist + forbidNonWhitelisted)"]
    Auth["JwtAuthGuard (live user & isActive)"]
    Role["RolesGuard (@Roles)"]
    Ctrl["Thin Controller + assertSelfOrAdmin"]
    Svc["Service (Business Logic)"]
    Prisma["PrismaService (Parameterized Queries)"]

    Req --> Helmet --> Cookie --> Cors --> Throttle --> Pipe --> Auth --> Role --> Ctrl --> Svc --> Prisma
```

---

## 5. Module Responsibilities (`apps/api`)

| Module | Responsibility |
|---|---|
| `AppModule` | Root module: `ConfigModule` with fail-fast `validateConfig()`, global `ThrottlerGuard` (`default`: 100 req/min) |
| `AuthModule` | Login (`5 req/min`), refresh rotation (`20 req/min`), logout, `/auth/me`, CSRF origin check, `JwtAuthGuard`, `RolesGuard`, `JwtStrategy` |
| `UsersModule` | User CRUD blueprint with pagination, explicit `select`, `ADMIN`-only list/create/admin-update/delete, and `assertSelfOrAdmin` IDOR checks |
| `HealthModule` | `GET /health` database readiness probe (`SELECT 1`; returns HTTP `503` if disconnected) |
| `PrismaModule` | Global `PrismaService` with NestJS lifecycle hooks (`onModuleInit`, `onModuleDestroy`, shutdown hooks) |

---

## 6. Database Architecture (`packages/database`)

- **Models**: `User` (`id`, `email`, `password`, `name`, `role`, `isActive`, `createdAt`, `updatedAt`) and `RefreshToken` (`id`, `tokenHash`, `familyId`, `userId`, `expiresAt`, `revokedAt`, `createdAt`, `updatedAt`).
- **Indexes & Integrity**: Unique `User.email`, unique `RefreshToken.tokenHash`, indexes on `RefreshToken.userId` and `RefreshToken.familyId`, `onDelete: Cascade` from `User` to `RefreshToken`.
- **Connections**: Pooled `DATABASE_URL` for runtime; direct `DIRECT_URL` for Prisma Migrate.
- **Safety**: Migration-first workflow (`prisma migrate dev` locally, `prisma migrate deploy` in CI/staging/production). Seed is env-driven and refuses production; production initialization uses `bootstrap-admin.ts`.

---

## 7. Frontend Architecture (`apps/web`)

- **Routing**: Next.js App Router (`/`, `/login`, `/dashboard`, `/dashboard/users`, `/dashboard/users/create`, `/dashboard/users/edit/[id]`).
- **API Client (`src/lib/axios.ts`)**: Centralized Axios instance with `withCredentials: true`, in-memory + session-cookie access token handling, and a queued 401 refresh interceptor.
- **Route Proxy (`src/proxy.ts`)**: Redirects unauthenticated navigations away from `/dashboard/*` as a UX convenience. Authorization is always enforced server-side by `apps/api`.
- **Brand Assets (`src/lib/brand-assets.ts`)**: Central references to transparent StackPlus logo variants served from `apps/web/public/brand/` (synced from root `image/`).

---

## 8. CI/CD & Non-Container Deployment

```mermaid
flowchart LR
    PR["Push / Pull Request"]
    CI["ci.yml (Native Node.js 20 + pnpm 9)"]
    Sec["security.yml (Blocking Scans)"]
    WebHost["Vercel / Node Frontend Host"]
    ApiHost["Railway / Render / Node PaaS"]
    PgHost[("Managed PostgreSQL (Neon / Supabase)")]

    PR --> CI
    PR --> Sec
    CI -->|"build passes"| WebHost
    CI -->|"build passes"| ApiHost
    ApiHost -->|"DATABASE_URL / DIRECT_URL"| PgHost
```

No Dockerfiles or container services are required in development, testing, CI/CD, or deployment.

---

## 9. Extending for New Products

1. Clone this repository as the foundation for the new product.
2. Add product-specific models in `packages/database/prisma/schema.prisma` and create a migration with `pnpm db:migrate`.
3. Add domain modules in `apps/api/src/<module>/` protected by `@UseGuards(JwtAuthGuard, RolesGuard)`.
4. Add frontend pages under `apps/web/src/app/` consuming the API via `@/lib/axios` and StackPlus brand assets via `@/lib/brand-assets`.
5. Update canonical documentation (`README.md`, `docs/*.md`) as architecture evolves — never create sequential `V1`/`V2`/`V3` copies.

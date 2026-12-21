# StackPlus Web Core

Reusable full-stack monorepo master template for **StackPlus Studio** web applications.

Built with native Node.js tooling (no Docker required), separated into clear workspace boundaries using **pnpm workspaces** and **Turborepo**:

- **Frontend (`apps/web`)**: Next.js 16 (App Router), React 19, Tailwind CSS v4, Axios (with automatic refresh queue), React Hot Toast
- **Backend (`apps/api`)**: NestJS 11, Passport/JWT (access token + rotated HttpOnly refresh cookie), Helmet, Throttler rate limiting, `ValidationPipe`, RBAC & ownership guards
- **Database (`packages/database`)**: PostgreSQL via Prisma ORM 5 (`@stackplus/database`) with migration-first workflow
- **Testing**: Jest (unit & coverage gate ≥ 70%), Supertest (API security E2E), Playwright (browser E2E), k6 (performance)
- **CI/CD & Security**: GitHub Actions (`ci.yml`, `security.yml`), Gitleaks, `pnpm audit`, Trivy filesystem scan

---

## Documentation Index

| Document | Responsibility |
|---|---|
| [`AGENTS.md`](./AGENTS.md) | Permanent operating rules for developers and AI agents |
| [`docs/architecture.md`](./docs/architecture.md) | System architecture, module boundaries, auth/request flows, Mermaid diagrams |
| [`docs/security-rules.md`](./docs/security-rules.md) | Security controls, auth lifecycle, RBAC, IDOR defense, CSRF, checklists |
| [`docs/database-standards.md`](./docs/database-standards.md) | Schema standards, Prisma migration workflow, query rules, seed & bootstrap |
| [`docs/brand-assets.md`](./docs/brand-assets.md) | Official StackPlus logo/image catalog, alpha verification, usage rules |
| [`docs/coding-standards.md`](./docs/coding-standards.md) | Naming conventions, NestJS/React patterns, DTO & Axios standards |
| [`docs/env-and-secrets.md`](./docs/env-and-secrets.md) | Environment variables, secret generation, isolation rules |
| [`docs/testing-runbook.md`](./docs/testing-runbook.md) | Running unit, coverage, API E2E, Playwright, and database safety guard |
| [`docs/perf-testing.md`](./docs/perf-testing.md) | k6 load testing methodology and local target safety guard |
| [`docs/ci-cd.md`](./docs/ci-cd.md) | Native GitHub Actions quality gate pipeline |
| [`docs/security-scanning.md`](./docs/security-scanning.md) | Blocking Gitleaks, `pnpm audit`, and Trivy security scanning |
| [`docs/deployment.md`](./docs/deployment.md) | Non-container deployment guide (Vercel, Railway/Node PaaS, Neon/PostgreSQL) |
| [`docs/newproject.md`](./docs/newproject.md) | Starting a new product repository from this master template |
| [`docs/ui.md`](./docs/ui.md) | UI design system, color tokens, typography, and component rules |

---

## Repository Structure

```text
stackplustudio-web-core/
├── apps/
│   ├── api/                    # NestJS 11 REST API
│   │   ├── src/
│   │   │   ├── auth/           # Login, refresh rotation, logout, /auth/me, guards
│   │   │   ├── users/          # User CRUD blueprint (RBAC + IDOR checks)
│   │   │   ├── health/         # GET /health database readiness probe
│   │   │   ├── prisma/         # PrismaService singleton with shutdown hooks
│   │   │   ├── app.module.ts   # Config validation & global ThrottlerGuard
│   │   │   └── main.ts         # Helmet, cookie-parser, ValidationPipe, CORS
│   │   └── test/               # Supertest E2E security tests & DB safety guard
│   │
│   └── web/                    # Next.js 16 App Router frontend
│       ├── public/brand/       # Web-served transparent StackPlus logo variants
│       ├── src/
│       │   ├── app/            # Landing, /login, /dashboard, /dashboard/users
│       │   ├── components/     # Reusable UI components
│       │   ├── lib/            # Axios client (refresh interceptor) & brand-assets.ts
│       │   └── proxy.ts        # Dashboard route redirect hint
│       └── e2e/                # Playwright smoke & auth route tests
│
├── packages/
│   └── database/               # @stackplus/database (Prisma 5 + PostgreSQL)
│       ├── prisma/
│       │   ├── schema.prisma   # User & RefreshToken models
│       │   ├── migrations/     # Committed SQL migration history
│       │   ├── seed.ts         # Env-driven development seed (no hardcoded creds)
│       │   └── bootstrap-admin.ts # Explicit one-time production admin bootstrap
│       └── index.ts
│
├── image/                      # Central source of official StackPlus brand assets
│   ├── logo/transparent/       # Verified alpha-transparent logos (light/dark use)
│   ├── logo/background/        # Contained logos with solid backgrounds
│   ├── banners/                # Promotional / hero background imagery
│   └── guidelines/             # Brand clear-space & construction guide
│
├── perf/k6/                    # k6 performance test scenarios & safety guard
├── docs/                       # Canonical engineering documentation
├── .github/workflows/          # ci.yml & security.yml (native Node.js, no Docker)
├── .gitleaks.toml              # Minimal secret-scanner allowlist
├── .env.example                # Placeholder environment template
├── AGENTS.md                   # Permanent developer & AI agent rules
├── turbo.json                  # Turborepo task pipeline
└── pnpm-workspace.yaml         # Workspace package boundaries
```

---

## Prerequisites

- **Node.js**: 20 LTS or newer
- **pnpm**: 9.x
- **PostgreSQL**: Local native PostgreSQL installation or an isolated hosted PostgreSQL branch (e.g., Neon, Supabase) — **Docker is not used or required**

---

## Quick Start

1. **Install dependencies**

   ```bash
   pnpm install
   ```

2. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Set `DATABASE_URL`, `DIRECT_URL`, and two distinct random secrets (`JWT_SECRET` and `JWT_REFRESH_SECRET`, each at least 32 characters):

   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

3. **Generate Prisma Client and apply migrations**

   ```bash
   pnpm db:generate
   pnpm db:migrate:deploy
   ```

4. **Seed an initial local admin (optional, non-production only)**

   Set `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` (minimum 12 characters) in `.env`, then run:

   ```bash
   pnpm db:seed
   ```

   For one-time production initialization, see [`docs/database-standards.md`](./docs/database-standards.md#6-bootstrap-admin-pertama) (`pnpm db:bootstrap-admin`).

5. **Run development servers**

   ```bash
   pnpm dev
   ```

   - Web: `http://localhost:3000`
   - Login: `http://localhost:3000/login`
   - API: `http://localhost:3001`
   - Health probe: `http://localhost:3001/health`

---

## Workspace Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Start `apps/web` and `apps/api` in development mode |
| `pnpm build` | Build production bundles for web and API |
| `pnpm typecheck` | Run TypeScript type checks across workspaces |
| `pnpm lint` | Run ESLint across workspaces |
| `pnpm test` | Run Jest unit tests |
| `pnpm test:cov` | Run unit tests with coverage gate (≥ 70%) |
| `pnpm --filter api test:e2e` | Run API security E2E suite (mocked DB) |
| `pnpm --filter web test:e2e` | Run Playwright browser smoke & auth tests |
| `pnpm db:generate` | Generate Prisma Client |
| `pnpm db:migrate` | Create and apply a development migration |
| `pnpm db:migrate:deploy` | Apply committed migrations (CI/staging/production) |
| `pnpm db:seed` | Run env-driven development seed |
| `pnpm db:bootstrap-admin` | Run explicit one-time production admin bootstrap |
| `pnpm perf:smoke` | Run k6 smoke test against local target |

---

## Security Highlights

- **Fail-fast config validation**: Refuses startup if `DATABASE_URL`, `JWT_SECRET`, or `JWT_REFRESH_SECRET` are missing, too short (< 32 chars), identical, or contain placeholders in production.
- **Session & refresh token rotation**: Short-lived access tokens (`15m` default) + SHA-256 hashed refresh tokens stored in PostgreSQL inside rotated `familyId` chains with reuse detection and immediate logout revocation.
- **CSRF & cookies**: Refresh token stored in `HttpOnly`, `SameSite=Lax`, `path=/auth` cookie (`Secure` in production) with explicit `Origin` checks on cookie-authenticated endpoints.
- **Authorization**: `JwtAuthGuard` verifies active user status and loads current `role` from PostgreSQL; `RolesGuard` and `assertSelfOrAdmin` enforce RBAC and IDOR defense.
- **Rate limiting**: Global `ThrottlerGuard` (`100 req/min`) with strict overrides on `POST /auth/login` (`5 req/min`) and `POST /auth/refresh` (`20 req/min`).
- **Database safety guard**: `test-safety.guard.ts` parses URLs strictly with exact hostname checks, prevents credential leakage, and supports Neon test databases only via explicit opt-in (`ALLOW_REMOTE_TEST_DB=true` + test database name).
- **Blocking security CI**: Gitleaks, `pnpm audit --prod --audit-level=high`, and Trivy filesystem scans fail CI on findings without `continue-on-error`.

---

## License & Ownership

Maintained by **StackPlus Studio Core Engineering Team**.

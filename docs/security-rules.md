# Security Rules — StackPlus Web Core

This document reflects the **actual implemented security controls** in `apps/api`, `apps/web`, and `packages/database`.

---

## 1. Defense-in-Depth Layers

| Layer | Implementation | Location | Purpose |
|---|---|---|---|
| **HTTP Security Headers** | `app.use(helmet())` | `apps/api/src/main.ts` | Sets CSP, `X-Frame-Options`, `X-Content-Type-Options`, and related browser protections |
| **Rate Limiting** | `ThrottlerGuard` (`default`: 100 req/min) with `@Throttle` overrides | `apps/api/src/app.module.ts`, `auth.controller.ts` | Brute-force protection (`POST /auth/login`: 5 req/min; `POST /auth/refresh`: 20 req/min) |
| **Mass-Assignment Guard** | `ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true })` | `apps/api/src/main.ts` | Rejects unknown payload fields with HTTP `400` |
| **Authentication & Session Rotation** | Bcrypt (12 rounds on seed/bootstrap), short-lived JWT access token (`15m` default), SHA-256 hashed refresh token in PostgreSQL | `apps/api/src/auth/auth.service.ts`, `auth.controller.ts` | Token rotation, reuse detection via `familyId`, session revocation on logout, active-account verification |
| **Cookie & CSRF Protection** | `HttpOnly`, `SameSite=Lax`, `path=/auth`, `Secure` in production + explicit `Origin` check | `apps/api/src/auth/auth.controller.ts` | Protects cookie-authenticated `/auth/refresh` and `/auth/logout` from cross-origin CSRF |
| **RBAC & IDOR Defense** | `JwtAuthGuard`, `RolesGuard`, `@Roles(...)`, `assertSelfOrAdmin` | `apps/api/src/auth/guards/`, `users.controller.ts` | Enforces active account status, live DB role lookup, admin-only endpoints, and ownership checks |
| **SQL Injection Defense** | Prisma ORM parameterized queries | `packages/database`, `apps/api/src/` | Prevents string-concatenated SQL |
| **Startup Config Validation** | `validateConfig()` | `apps/api/src/app.module.ts` | Fails fast if secrets are missing, `< 32` chars, identical, placeholders in production, or invalid `DATABASE_URL` |
| **Test Database Safety Guard** | `assertSafeTestDatabase()` | `apps/api/test/test-safety.guard.ts` | Parses URL strictly, exact hostname check, hides raw URL, blocks remote DBs unless explicit Neon test opt-in |

---

## 2. Authentication & Session Lifecycle

1. **Login (`POST /auth/login`)**: Validates email (lowercased) + password with bcrypt and verifies `user.isActive === true`. Issues a short-lived access token (`type: 'access'`) in the response body and a refresh token (`type: 'refresh'`, `jti`, `familyId`) in an `HttpOnly` cookie scoped to `path=/auth`. Only the SHA-256 hash of the refresh token is persisted in `RefreshToken`.
2. **API Access**: Clients send `Authorization: Bearer <access_token>`. `JwtStrategy` rejects refresh tokens, loads the user from PostgreSQL, verifies `isActive`, and uses the current database `role` so role changes and deactivation apply immediately.
3. **Refresh (`POST /auth/refresh`)**: Checks request `Origin` against `FRONTEND_URL`, verifies the refresh JWT signature and `type === 'refresh'`, looks up the hashed token:
   - If already revoked → **reuse detected**: revokes every token in that `familyId` and returns `401`.
   - If expired or user deactivated → revokes token/family and returns `401`.
   - Otherwise → atomically revokes the old token and stores a new rotated token in the same `familyId`, returning a fresh access token with the current DB `role`.
4. **Logout (`POST /auth/logout`)**: Checks `Origin`, revokes the entire `familyId` in PostgreSQL, and clears the `refresh_token` cookie.
5. **Profile (`GET /auth/me`)**: Protected by `JwtAuthGuard`; returns the current user without password.

---

## 3. Backend Endpoint Checklist

- Apply `@UseGuards(JwtAuthGuard, RolesGuard)` at the controller level for protected resources.
- Restrict privileged routes with `@Roles('ADMIN')`.
- Enforce server-side ownership checks (`assertSelfOrAdmin`) for user-scoped reads and updates.
- Validate all inputs with `class-validator` DTOs; never trust `role` from self-service update DTOs (`UpdateUserDto` omits `role`).
- Always use explicit Prisma `select` clauses that exclude `password`.
- Keep controllers thin and business logic in services.

---

## 4. Frontend Security Rules (`apps/web`)

- Always use the centralized Axios client (`import { api } from '@/lib/axios'`), configured with `withCredentials: true` and an automatic 401 refresh queue.
- Never store refresh tokens in JavaScript-accessible storage (`localStorage`, `sessionStorage`, or JS cookies).
- Treat `apps/web/src/proxy.ts` cookie checks strictly as a navigation UX redirect — never as authorization proof. All authorization is enforced by `apps/api`.
- Show user-friendly messages via `react-hot-toast`; never use `alert()` or expose raw Prisma/database errors.

---

## 5. Seed & Bootstrap Security

- `packages/database/prisma/seed.ts` refuses to run when `NODE_ENV === 'production'`, requires `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD` (≥ 12 chars), and never overwrites existing user passwords.
- `packages/database/prisma/bootstrap-admin.ts` requires `ALLOW_ADMIN_BOOTSTRAP=true`, enforces strong mixed-character passwords, and aborts if any `ADMIN` account already exists.

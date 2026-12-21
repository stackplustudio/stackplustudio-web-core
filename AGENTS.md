# AGENTS.md — StackPlus Web Core Operating Rules

This is the single canonical ruleset for developers and AI coding agents working in `stackplustudio-web-core` and product repositories derived from it.

## 1. Repository Overview

- Monorepo managed with **pnpm workspaces** and **Turborepo**.
- `apps/web`: Next.js 16 (App Router), React 19, Tailwind CSS v4.
- `apps/api`: NestJS 11 REST API.
- `packages/database`: `@stackplus/database` (Prisma 5 + PostgreSQL).
- `image/`: Central source of official StackPlus brand assets.
- `docs/`: Canonical engineering documentation.

Always inspect actual source files before assuming documented behavior matches the implementation.

## 2. Non-Negotiable Rules

1. **No Docker**: Do not install Docker, run Docker/Compose commands, create Dockerfiles, or make containerization a prerequisite in development, testing, CI/CD, or deployment. Use native Node.js tooling and non-container PostgreSQL connectivity.
2. **No sequential versioned docs**: Never create `README-V2.md`, `ARCHITECTURE-V3.md`, `SECURITY-V4.md`, or similar competing documents. Always update the existing canonical file and rely on Git history for versioning.
3. **One source of truth**: Keep `README.md`, `docs/*.md`, and Mermaid diagrams synchronized with the actual source code. Never document unimplemented features as completed.
4. **Official brand assets only**: Use approved assets from `image/` (documented in `docs/brand-assets.md`). Never replace them with placeholder, online, or AI-generated logos. Do not overwrite, crop, recolor, or distort original files.
   - Use **transparent** logo variants (`image/logo/transparent/`, synced to `apps/web/public/brand/`) for headers, footers, navigation, auth pages, and dashboards.
   - Reference them via `apps/web/src/lib/brand-assets.ts`.
   - Select blue vs. white variants based on background contrast.
5. **Security by default**:
   - Protect backend endpoints with `JwtAuthGuard`, `RolesGuard`, `@Roles(...)`, and server-side ownership checks (`assertSelfOrAdmin`).
   - Validate all payloads with strict DTOs (`whitelist: true`, `forbidNonWhitelisted: true`).
   - Keep `apps/web` decoupled from `packages/database` (all data access goes through the NestJS API via `@/lib/axios`).
   - Never hardcode secrets, default passwords, or personal founder data in code, seeds, tests, or docs.
   - Never bypass `test-safety.guard.ts`, `perf/k6/lib/safety.js`, coverage thresholds, or security scanners (`continue-on-error` is prohibited on blocking scans).
6. **Migration-first database changes**: Modify `packages/database/prisma/schema.prisma`, create a SQL migration with `pnpm db:migrate`, and apply in CI/staging/production with `pnpm db:migrate:deploy`. Never run destructive operations against unknown or production databases.
7. **Protect existing work**: Inspect `git status` before making changes, never run `git reset --hard`, and never push/deploy without explicit authorization.

## 3. Canonical Documentation Map

| Topic | File |
|---|---|
| System architecture & diagrams | `docs/architecture.md` |
| Security, auth & authorization | `docs/security-rules.md` |
| Database, migrations & bootstrap | `docs/database-standards.md` |
| Brand assets & logo usage | `docs/brand-assets.md` |
| Coding standards | `docs/coding-standards.md` |
| Environment & secrets | `docs/env-and-secrets.md` |
| Testing runbook | `docs/testing-runbook.md` |
| Performance testing (k6) | `docs/perf-testing.md` |
| CI/CD pipeline | `docs/ci-cd.md` |
| Security scanning | `docs/security-scanning.md` |
| Deployment (non-container) | `docs/deployment.md` |
| Starting a new product | `docs/newproject.md` |
| UI design system | `docs/ui.md` |

## 4. Verification Quality Gates

Run from the repository root before declaring work complete:

```bash
pnpm install --frozen-lockfile
pnpm db:generate
pnpm typecheck
pnpm lint
pnpm test:cov
pnpm --filter api test:e2e
pnpm build
```

When changing major UI flows, also run `pnpm --filter web test:e2e`. Report any gate that could not be executed honestly — never claim skipped tests passed.

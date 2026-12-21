# CI/CD Quality Gates — StackPlus Web Core

Two native GitHub Actions workflows enforce quality and security without Docker:

- `.github/workflows/ci.yml`
- `.github/workflows/security.yml`

---

## 1. `ci.yml` — Quality Gate

Triggered on `push` to `main`, `chore/*`, `feat/*`, `fix/*`, and on `pull_request` to `main`.

Job `quality-gate` (minimal `permissions: contents: read`, Node.js 20, pnpm 9):

1. `pnpm install --frozen-lockfile`
2. `pnpm db:generate`
3. `pnpm typecheck`
4. `pnpm lint`
5. `pnpm test:cov` (unit & security regression tests, coverage ≥ 70%)
6. `pnpm --filter api test:e2e` (API security E2E suite, mocked DB)
7. Optional: `prisma migrate deploy` against a dedicated test PostgreSQL database **only** when repository secret `TEST_DATABASE_URL` is configured (never a production database)
8. `pnpm build` (production builds for `apps/web` and `apps/api`)

---

## 2. `security.yml` — Blocking Security Scans

Triggered on `push` to `main`, `pull_request` to `main`, and weekly schedule (`0 0 * * 0` UTC).

All three jobs are **blocking** (no `continue-on-error`):

| Job | Tool | Scope |
|---|---|---|
| `secret-scan` | Gitleaks (`.gitleaks.toml`) | Detects committed secrets across Git history |
| `dependency-audit` | `pnpm audit --prod --audit-level=high` | High/critical vulnerabilities in production dependencies |
| `filesystem-scan` | Trivy (`fs`, `vuln,secret,config`) | High/critical vulnerabilities, secrets, and misconfigurations |

---

## 3. Running Equivalent Checks Locally

```bash
pnpm install --frozen-lockfile
pnpm db:generate
pnpm typecheck
pnpm lint
pnpm test:cov
pnpm --filter api test:e2e
pnpm build
```

Docker is not required for local or CI verification.

# Testing Runbook — StackPlus Web Core

All testing in StackPlus Web Core uses native Node.js tooling and PostgreSQL — **no Docker required**.

---

## 1. Test Layers

| Layer | Command | Database | Purpose |
|---|---|---|---|
| **Unit & Security Regression** | `pnpm test` | Mocked | Auth, token rotation, reuse detection, RBAC, DTOs, `TestSafetyGuard` |
| **Coverage Gate (≥ 70%)** | `pnpm test:cov` | Mocked | Enforces branch, function, line, and statement coverage thresholds |
| **API E2E Security Suite** | `pnpm --filter api test:e2e` | Mocked | Helmet headers, `ValidationPipe`, mass-assignment, SQLi handling, CSRF, 401 checks |
| **Frontend Browser E2E** | `pnpm --filter web test:e2e` | Live web server | Playwright smoke & route redirect checks |
| **Performance Tests (k6)** | `pnpm perf:smoke` | Local API only | Latency/error baselines guarded by `perf/k6/lib/safety.js` |

Always distinguish **mocked tests** from tests executed against a **real PostgreSQL database**.

---

## 2. Database Safety Guard (`TestSafetyGuard`)

Before running any test that connects to PostgreSQL, `apps/api/test/test-safety.guard.ts`:

1. Parses `DATABASE_URL` strictly using `new URL()` (never logs the raw URL or credentials).
2. Allows exact local hostnames: `localhost`, `127.0.0.1`, `::1`.
3. Blocks remote hosts such as `*.supabase.co`, `*.pooler.supabase.com`, `*.rds.amazonaws.com`, `*.database.azure.com`, and `*.cockroachlabs.cloud`.
4. Supports isolated **Neon test branches** **only** when both conditions hold:
   - `ALLOW_REMOTE_TEST_DB=true`
   - Hostname ends with `.neon.tech` AND database name explicitly contains a test marker (`test`, `testdb`, `*_test`, `*-test`, `*_test_*`, `*-test-*`).

---

## 3. Running with a Dedicated Test Database (Native, No Docker)

Use either:
- A local native PostgreSQL installation (`postgresql://USER:PASS@localhost:5432/stackplus_test`), or
- An isolated Neon test branch with `ALLOW_REMOTE_TEST_DB=true`.

Apply committed migrations before running database-backed checks:

```bash
pnpm --filter @stackplus/database exec prisma migrate deploy
```

Never point tests or `prisma migrate reset` at a staging or production database.

---

## 4. Playwright E2E

```bash
pnpm --filter web test:e2e
```

Playwright starts the Next.js server automatically unless `PLAYWRIGHT_TEST_BASE_URL` or an existing server on `http://localhost:3000` is used.

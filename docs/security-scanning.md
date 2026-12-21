# Security Scanning — StackPlus Web Core

Automated security scanning runs natively in `.github/workflows/security.yml` without Docker.

---

## 1. Automated Blocking Scanners

| Layer | Tool | Blocking | Trigger |
|---|---|---|---|
| Secret detection | Gitleaks | Yes | Push/PR to `main`, weekly schedule |
| Production dependency CVEs | `pnpm audit --prod --audit-level=high` | Yes | Push/PR to `main`, weekly schedule |
| Filesystem vuln, secret & config scan | Trivy (`scan-type: fs`) | Yes | Push/PR to `main`, weekly schedule |

None of these jobs use `continue-on-error`. Any high/critical finding or leaked secret fails the workflow.

---

## 2. Configuration

- **`.gitleaks.toml`** (single canonical file at repo root): extends Gitleaks defaults and allowlists only `.env.example` and `.gitleaks.toml` itself. Do not add blanket allowlists for source, test, or documentation directories.
- **`.trivyignore`**: document any justified temporary exception with finding ID, reason, risk, owner, review date, and remediation plan.

---

## 3. Running Scans Locally (Optional)

```bash
# Gitleaks
gitleaks git --config .gitleaks.toml --verbose .

# pnpm dependency audit
pnpm audit --prod --audit-level=high

# Trivy filesystem scan
trivy fs --scanners vuln,secret,config --severity HIGH,CRITICAL --exit-code 1 .
```

---

## 4. Handling Findings

- **Leaked secret**: Rotate the credential immediately, remove it from repository history, and verify it is no longer valid.
- **High/critical dependency CVE**: Upgrade to a patched compatible release, re-run all quality gates, and verify the scan passes.
- **Misconfiguration**: Fix the underlying configuration file rather than suppressing the scanner.

# MARCHEL STORE — PHASE 6C.4.3 AUTOMATED POWERSHELL RUNTIME VALIDATION REPORT

Date: 2026-12-06 (Asia/Bangkok)

## 1. Executive Summary

**Status: BLOCKED — automation is prepared, but it has not been run in the user's native LENOVO PowerShell session.** The Codex session does not expose that terminal. The Codex sandbox was used only for repository inspection and static syntax checks; no Wrangler runtime validation, HTTP request, or database query was run from it.

The PowerShell runner now validates that it is running as Windows account `LENOVO`, validates the isolated TEST Hyperdrive binding, suppresses Wrangler dotenv loading, checks Wrangler authentication without initiating OAuth, performs a TEST-only dry-run, launches a loopback-only local preview, performs GET health and read-only database checks, and stops only the preview process tree it created. A TEST-only database identity route was added to the existing test Worker harness to provide current database, user, PostgreSQL version, and SSL status using a SELECT query.

## 2. Initial Git Baseline

- Branch: `main`
- HEAD: `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0`
- Initial status for this phase: 0 staged, 0 modified, 23 untracked.
- Existing untracked files were preserved.

## 3. Environment Verification

The prior phase observed Node.js `v24.17.0`, npm `11.13.0`, and Wrangler `4.171.0` in the Codex environment. The new script checks versions again on the LENOVO host when the user runs it. Windows account, computer name, PowerShell version, backend working directory, and Wrangler auth for the native session are **NOT VERIFIED** until then.

The script deliberately exits before Wrangler commands if the account is not `LENOVO`, current directory is not the backend folder, config or entry point is inaccessible, or authentication check fails. It runs `wrangler whoami` without printing its output and never starts OAuth.

## 4. Test Configuration Audit

The current TEST Wrangler config identifies:

- Worker: `marchel-store-phase6c3-backend-preview`
- Entry point: `phase6c3/worker.mjs`
- Binding: `HYPERDRIVE`
- Hyperdrive ID: `1523186efbfc4628ad403fe9b58695a3`
- Remote binding: `true` for local `wrangler dev` use
- `NODE_ENV`: `test`
- Production Hyperdrive ID: absent
- `workers_dev`: `false`

The script asserts these conditions and never invokes `wrangler dev --remote`.

## 5. Environment Isolation

The script does not open or print `.env`. For its child Wrangler commands it sets `CLOUDFLARE_LOAD_DEV_VARS_FROM_DOT_ENV=false`, removes inherited process-only database URL variables and any local Hyperdrive connection-string override, and supplies only a non-secret test JWT placeholder for the harness. It restores the prior process environment when it exits. It refuses to continue if a `.dev.vars*` file exists beside the TEST config, without reading its contents.

The temporary Wrangler logs go under `%TEMP%\MarchelStore-Phase6C43`, outside the repository. Runtime isolation still requires the script to run successfully on LENOVO.

## 6. Script Implementation

Created `backend/scripts/phase6c43-runtime-validation.ps1`. It performs these stages in order:

1. Verify LENOVO account, PowerShell context, backend working directory, repository state, Node/npm/Wrangler availability, and file accessibility.
2. Parse and validate the TEST-only Worker config and exact Hyperdrive ID.
3. Block unsafe dotenv/dev-vars and inherited database configuration paths.
4. Run Wrangler `whoami` without OAuth and suppress identity details.
5. Run `wrangler deploy --dry-run` with the TEST config.
6. Only after dry-run passes, start `wrangler dev` bound to `127.0.0.1` on a free local port. The command has no `--remote` flag.
7. GET `/api/health`, then GET `/api/db-check` (which runs `SELECT 1`), then GET `/__phase6c43/db-identity`.
8. Check database `postgres`, PostgreSQL 17.12, SSL active, and a non-empty database username.
9. In `finally`, stop only the preview process tree started by the script and restore process environment values.

The identity endpoint exists only in the Phase 6C.3 test Worker harness, is allowed only when `NODE_ENV=test`, and executes a read-only SELECT against the test Hyperdrive connection. The script binds the preview to loopback only. No production source or runtime uses this test entry point.

## 7. Static Validation

| Check | Result | Status |
|---|---|---|
| PowerShell parser on new script | No parse errors | PASSED |
| Node syntax check on test Worker | Passed | PASSED |
| TEST Wrangler JSON config check | Exact single TEST Hyperdrive ID and `remote=true` | PASSED |
| Native LENOVO runtime execution | Not available from this session | NOT RUN |

## 8. Runtime Test Evidence

| Test | Result | Status |
|---|---|---|
| Windows identity and working directory | Script will verify on LENOVO; not run here | NOT RUN |
| Wrangler `whoami` on LENOVO | Not run; no OAuth attempted | NOT RUN |
| TEST dry-run | Not run in native session | NOT RUN |
| Local preview | Not run | NOT RUN |
| GET `/api/health` | Not run | NOT RUN |
| GET `/api/db-check` / `SELECT 1` | Not run | NOT RUN |
| Supabase DB identity / PostgreSQL / SSL | Not run | NOT RUN |

No runtime success is claimed.

## 9. Error Recovery

- The TEST Hyperdrive config already had `remote: true` from Phase 6C.4.1; no further Wrangler config change was needed.
- The previous app `/api/db-check` route verifies only `SELECT 1`; the test harness now has a dedicated local diagnostic route to verify identity and SSL without reading application records.
- The earlier esbuild access-denied error is not fixable from this sandbox without using a forbidden execution context or expanding filesystem access. The new runner is designed to reproduce and report that result from the user's ordinary PowerShell context. No file moves or permission changes were made.

## 10. Files Changed

- **Created:** `backend/scripts/phase6c43-runtime-validation.ps1`
- **Updated:** `backend/phase6c3/worker.mjs` — added the test-only identity SELECT route.
- **Created:** this report.
- No production Worker, Pages, Wrangler production config, application business logic, database, or dependency was changed.

## 11. Production Safety

- Neon: not accessed or changed.
- Production Hyperdrive: not used or changed.
- Production Worker / Pages / DNS / secrets: not changed.
- Supabase: no query or write was run in this Codex phase; the script targets the TEST Hyperdrive only.
- No migration, deployment, or cutover occurred.

## 12. Final Status and User Run Step

**BLOCKED pending native execution.** From ordinary PowerShell as LENOVO, run:

```powershell
Set-Location 'C:\Users\LENOVO\Downloads\marchel_store_old\Marchel Store\backend'
powershell.exe -NoProfile -ExecutionPolicy Bypass -File '.\scripts\phase6c43-runtime-validation.ps1'
```

`ExecutionPolicy Bypass` applies only to this PowerShell process and does not change system policy. The script itself stops on the first failed prerequisite, does not elevate, and never deploys. If it reports a blocker, share the sanitized output only; do not send credentials or `.env` contents. The script prints its `%TEMP%` diagnostic-log location if logs were created.

## 13. Git Status After Changes

After adding the script, updating the test Worker, and creating this report, the observed status is `main`, HEAD `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0`, 0 staged, 0 modified, 25 untracked. The runner reports its baseline counts when it executes. Verify again after the user-side run.

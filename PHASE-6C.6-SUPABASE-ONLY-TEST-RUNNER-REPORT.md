# PHASE 6C.6 — Supabase-Only Test Runner Report

## 1. Executive summary

**Final decision: `BLOCKED — NO DATABASE TESTS EXECUTED.`**

A dedicated Supabase-only, read-only test path and database-free safety tests were implemented. The runner verified Cloudflare metadata for the exact approved TEST Hyperdrive ID and a Supabase origin. Before constructing Prisma, the Worker rejected the Hyperdrive runtime connection because its database path did not match the verified origin database (`postgres`). The runner returned nonzero and stopped the Worker. No Prisma connection, database query, write, migration, or cleanup of database records occurred.

The runtime/database mismatch is intentionally not bypassed. Target isolation for an actual database connection cannot be proven until the cause is resolved.

## 2. Initial repository state

- The existing `test/helpers/testDatabase.js`, `prisma-test-target.cjs`, and `prisma.test.config.ts` were tied to a Neon host/database/role and Neon-specific URLs.
- `prisma.test.config.ts` imported `dotenv/config`, which could load local `.env` values.
- Backend package scripts exposed existing Neon-oriented integration/migration commands.
- `backend/wrangler.phase6c3-test.jsonc` used the TEST Hyperdrive ID, but the prior Worker identity check alone did not compare the binding's runtime connection target to the origin metadata.
- The working tree was already dirty before this phase. Existing `.wrangler` state changes and prior phase reports/scripts were preserved.

## 3. Root cause of Neon-only configuration

The existing database test helper and Prisma test config share a checked-in approved Neon target and require `TEST_DATABASE_URL`, `TEST_MIGRATION_DATABASE_URL`, `NEON_DATABASE_URL`, Neon-specific roles, and the `neondb` database. The test Prisma config also loads `.env`. These assumptions make it unsafe for Supabase testing and could create an accidental direct-URL fallback.

## 4. Files inspected

- `backend/test/helpers/testDatabase.js`
- `backend/test/helpers/testDatabase.test.js`
- `backend/prisma-test-target.cjs`
- `backend/prisma.test.config.ts`
- `backend/prisma/schema.prisma`
- `backend/src/prismaClient.js`
- `backend/src/worker.js`
- `backend/wrangler.phase6c3-test.jsonc`
- `backend/package.json`
- `backend/scripts/phase6c43-runtime-validation.ps1`
- `backend/phase6c3/worker.mjs`
- `backend/wrangler.jsonc`
- Existing backend tests and package scripts

## 5. Files changed

- `backend/package.json` — added `test:integration:supabase`.
- `backend/test/supabase/targetGuard.cjs` — isolated fail-closed checks for test config, Hyperdrive ID, origin metadata, runtime connection, and deterministic Prisma disconnect.
- `backend/test/supabase/targetGuard.test.js` — safety tests with no database access.
- `backend/test/supabase/readOnlyWorker.mjs` — dedicated read-only Worker; validates target before Prisma creation.
- `backend/wrangler.phase6c6-supabase-test.jsonc` — dedicated test-only config with the approved TEST binding and `workers_dev: false`.
- `backend/scripts/test-integration-supabase.ps1` — native Windows runner with environment isolation, origin metadata preflight, loopback-only preview, and process cleanup.
- `PHASE-6C.6-SUPABASE-ONLY-TEST-RUNNER-REPORT.md` — this report.

Existing Neon test helpers/config, production Worker config, application source, Prisma schema, and migrations were not changed.

## 6. Supabase TEST target validation design

Before any database-capable request, the runner:

1. Validates the dedicated config has exactly one `HYPERDRIVE` binding, `remote: true`, the approved TEST ID, the dedicated Worker entry, test environment, and no production ID or direct database URL variables.
2. Rejects `.dev.vars`, disables Wrangler dotenv loading, clears inherited database URL variables and the local Hyperdrive override, and does not read `.env`.
3. Uses read-only `wrangler hyperdrive get` metadata. It requires the returned ID to equal the approved TEST ID and the metadata origin to be a Supabase host using database `postgres`. Credentials and raw CLI output are captured only in memory and never emitted.
4. Starts a loopback-only local Wrangler preview using only the dedicated test config and verified metadata.
5. The Worker repeats target/origin checks against the actual binding before calling the Prisma client factory. It rejects a runtime database path that differs from the metadata target.
6. If all checks pass, the Worker makes read-only identity, SSL, server-version, and table-catalog queries. Prisma disconnect is in a `finally` block.

No Prisma migration or write operation is available in this runner.

## 7. Production and Neon rejection evidence

- Unit tests reject the production Hyperdrive ID, Neon origin hosts, unknown hosts/IDs, missing config/binding, direct database URL variables, and runtime origin/database mismatches.
- The dedicated config statically contains only the approved TEST Hyperdrive ID and does not contain the production ID.
- The PowerShell runner clears direct database URL and local-binding overrides and disables dotenv loading before running Wrangler.
- The read-only Cloudflare metadata lookup returned the approved Hyperdrive ID and a Supabase origin. No credentials or raw connection string were printed.
- At runtime, the Worker classified the supplied connection host as an opaque proxy host and the connection database as different from the verified metadata database. It returned `TARGET_REJECTED` before constructing Prisma.
- No production Hyperdrive, Neon database, production configuration, or database write was used.

## 8. Test runner architecture

Command:

```powershell
npm run test:integration:supabase
```

The script runs only `test/supabase/targetGuard.test.js` before the metadata check, then uses a dedicated test-only Worker. The ordinary `npm test` remains a local Node test suite and does not connect to Supabase. The runner binds only to `127.0.0.1`, never deploys, and returns a nonzero exit code for a failed guard or target check.

The runtime connection URL is not treated as an origin proof by itself. Wrangler can provide an opaque proxy host; the expected target proof is the exact configured binding ID plus Cloudflare origin metadata, with the runtime database checked against that origin. The observed database-path mismatch fails that final check.

## 9. Tests executed and exact results

- `node --test test/supabase/targetGuard.test.js` — **13 passed, 0 failed**.
- `npm test` in `backend` — **62 passed, 0 failed, 1 skipped** (the pre-existing integration test remains explicitly skipped).
- `npx prisma validate --schema prisma/schema.prisma` — **PASS**.
- PowerShell parser validation of `scripts/test-integration-supabase.ps1` — **PASS**.
- `npm run test:integration:supabase` — target guard tests passed and Cloudflare origin metadata validated; runner then returned **nonzero** because runtime connection database did not match verified origin database. No DB connection followed.

## 10. Database connectivity evidence

**Not performed.** The TEST binding and Supabase origin metadata were inspected through Cloudflare configuration metadata, but the Worker stopped during runtime target validation. Prisma Client construction and all database SQL (identity, version, SSL, and table visibility) were not reached. This is not a connectivity pass.

## 11. Cleanup evidence

- No application records or other test data were created.
- No database writes or migrations were executed.
- The test Worker process was stopped by the runner after the failed target check.
- Inherited process environment values were restored in the runner's `finally` block.
- No Prisma client existed, so there was no database connection to disconnect.

## 12. Security and isolation assessment

- Production Hyperdrive ID: rejected by test and runner checks.
- Neon origin: rejected by test and runner checks.
- Missing/ambiguous target: fails closed.
- `.env` / direct URL fallback: disabled and environment overrides cleared.
- Secrets: not included in output or report.
- Production Worker/configuration, schema, migrations, data, and deployment: untouched.
- Read-only metadata inspection only; no database identity query was run.

## 13. Remaining limitations

The verified Hyperdrive metadata reports the Supabase `postgres` database, while the runtime binding connection URL reports a different database path. The current safety guard must remain in place. Do not weaken or bypass it. Resolve why the test binding runtime URL differs from its Cloudflare Hyperdrive origin metadata, then rerun the dedicated runner and verify database identity before any broader integration tests.

The existing application-level integration suite still contains no Supabase business-flow tests. Cart API remains unimplemented; these Phase 6C.5 observations were not changed in this phase.

## 14. Final Git status

Tracked modifications after completion:

- Pre-existing `.sqlite-shm` and `.sqlite-wal` changes remain untouched.
- `backend/package.json` contains the new command.
- The main Wrangler SQLite state file, which was clean at task start and changed during our local preview, was restored to its `HEAD` version after explicit user approval.

Pre-existing untracked `.agents/`, Phase 6B–6C.5 reports/materials, Wrangler state/temp directories, `backend/phase6c3/`, the Phase 6C.4.3 script, prior TEST config, and `skills-lock.json` remain. Phase 6C.6 added the files listed in Section 5. No schema, migration, production config, or application business logic changed.

## 15. Final decision

**`BLOCKED — NO DATABASE TESTS EXECUTED.`**

The isolated runner and database-free safety tests are implemented and passing. Actual database testing remains blocked because runtime target verification rejected a database-path mismatch before Prisma initialization. Do not proceed to Phase 6C.7 until this mismatch is understood and Phase 6C.6 is reviewed and accepted.

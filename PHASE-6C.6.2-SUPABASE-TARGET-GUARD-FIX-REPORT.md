 # PHASE 6C.6.2 — Supabase TEST Target Guard Fix Report

## 1. Root cause

Wrangler's local Hyperdrive proxy does not expose the origin URL in
`HYPERDRIVE.connectionString`. The verified local mapping is:

- Host: a 32-character hexadecimal label followed by `.hyperdrive.local`.
- Database path: the selected Hyperdrive ID.
- Local port: 5432.

Hyperdrive metadata separately identifies the origin as a Supabase host,
database `postgres`, port 5432. The prior guard incorrectly compared the
runtime path to the origin database name and treated non-Supabase arbitrary
proxy hosts as potentially acceptable.

## 2. Code changes

The guard now independently verifies:

1. Binding ID and metadata ID both exactly equal the approved TEST ID; the
   production ID is explicitly rejected.
2. Origin hostname is a Supabase domain, origin database is exactly `postgres`,
   and origin port is exactly 5432.
3. Runtime hostname matches the Wrangler proxy shape
   `^[a-f0-9]{32}\.hyperdrive\.local$`.
4. Runtime database path exactly equals the approved Hyperdrive ID.
5. Runtime port is 5432 and the URL is a PostgreSQL connection with
   credentials present.

The Prisma factory remains strictly after successful validation. Regression
tests now model the observed Wrangler mapping and cover rejected IDs, Neon,
unknown origins, non-Supabase origins, missing metadata/binding, invalid
connection strings, path/host/port mismatches, and factory non-invocation.

The runner gained `-ValidateOnly`. This mode runs the mock guard tests and
checks read-only Cloudflare Hyperdrive metadata, then exits without starting a
Worker or performing database connectivity checks. The Worker now receives
and verifies the origin port as part of metadata.

## 3. Files changed

- `backend/test/supabase/targetGuard.cjs`
- `backend/test/supabase/targetGuard.test.js`
- `backend/test/supabase/readOnlyWorker.mjs`
- `backend/scripts/test-integration-supabase.ps1`
- `PHASE-6C.6.2-SUPABASE-TARGET-GUARD-FIX-REPORT.md`

The dedicated Wrangler config, production config, Neon configuration, Prisma
schema, migrations, and business logic were not changed.

## 4. Regression test results

- `node --test test/supabase/targetGuard.test.js` — **17 passed, 0 failed**.
- `npm test` in `backend` — **66 passed, 0 failed, 1 skipped** (the existing
  role-management integration test remains skipped).
- `npx prisma validate --schema prisma/schema.prisma` — **PASS**.
- PowerShell parser validation of the runner — **PASS**.
- Runner safety mode (`powershell -NoProfile -ExecutionPolicy Bypass -File
  scripts/test-integration-supabase.ps1 -ValidateOnly`) — **PASS**. Approved
  TEST ID and Supabase origin metadata validated; no Worker preview or database
  connectivity test started.

## 5. Target rejection and acceptance evidence

The mock tests prove:

- Valid Supabase origin metadata plus Wrangler's local proxy host, approved-ID
  runtime path, and port 5432 are accepted.
- Production and unknown Hyperdrive IDs are rejected.
- Neon and non-Supabase origin hosts are rejected.
- Unknown runtime hosts, wrong runtime paths, and incorrect ports are rejected.
- A non-`postgres` or missing origin database/port is rejected.
- Missing metadata, missing binding, and invalid connection strings are
  rejected.
- Prisma's factory is not called after failed target validation.

The runner's metadata-only validation additionally retrieved the approved
Hyperdrive metadata and verified the expected Supabase origin. No credentials
or connection-string contents were emitted.

## 6. Database connectivity status

The read-only connectivity test was run **after explicit user approval** using
the dedicated runner and approved TEST Hyperdrive only.

- Runner result: **PASS**, exit code 0.
- HTTP response: 200, result `OK`.
- Database identity: `postgres`.
- PostgreSQL version: `17.12`.
- SSL: active.
- Required application tables visible: 8.
- TEST Worker process: stopped by the runner.
- Writes, migrations, seeds, and destructive operations: none.

The result proves read-only PrismaPg connectivity through the verified TEST
binding for this invocation; it does not constitute end-to-end business-flow
integration testing.

## 7. Git status

Existing unrelated/previous changes remain untouched, including the
Phase 6C.6 package script, prior reports and artifacts, and the pre-existing
`.sqlite-shm` / `.sqlite-wal` modifications. The files listed in Section 3 are
the intentional Phase 6C.6.2 changes. No production config, schema, migration,
or database data was modified. `git diff --check` passed.

## 8. Final decision

**PASS — target validation is verified, and the approved read-only Supabase
TEST connectivity check passed.**

The only allowed database target remains the approved Supabase TEST Hyperdrive.
No production or Neon target was accessed. Broader write-based or business-flow
integration testing remains outside this phase.

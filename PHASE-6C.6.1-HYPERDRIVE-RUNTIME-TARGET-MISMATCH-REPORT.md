# PHASE 6C.6.1 — Hyperdrive Runtime Target Mismatch Investigation

## 1. Executive summary

**Decision: `ROOT CAUSE VERIFIED — FIX PLAN REQUIRED.`**

The approved Hyperdrive metadata identifies a Supabase origin using database `postgres`, port 5432. In Wrangler local mode, a disposable Worker that only parsed `HYPERDRIVE.connectionString` received a synthetic host ending in `.hyperdrive.local`, port 5432, and a database path equal to the approved Hyperdrive ID. It did not import Prisma, open a database connection, or execute SQL.

The current guard incorrectly requires the local runtime database path to equal the origin database name. A database-free mock using the observed Wrangler shape reproduces the rejection and verifies Prisma's client factory is not called. No source/configuration changes were made in this investigation. The minimum fix and regression tests are proposed below for review before implementation.

## 2. Hyperdrive metadata evidence

Read-only command: `wrangler hyperdrive get 1523186efbfc4628ad403fe9b58695a3`.

The command succeeded (exit code 0) and returned a structured Hyperdrive configuration. Only these allowlisted values were emitted:

| Field | Verified value |
|---|---|
| Hyperdrive ID | `1523186efbfc4628ad403fe9b58695a3` |
| Origin hostname | `db.vxgvcmibusurqojcasul.supabase.co` |
| Origin database | `postgres` |
| Origin port | `5432` |
| Metadata status | Command succeeded; config/origin fields present |

Origin user and all credential fields were intentionally not read into output or displayed.

## 3. Worker runtime evidence

A disposable temporary Wrangler config bound only the approved TEST Hyperdrive ID. Its Worker did nothing except parse `env.HYPERDRIVE.connectionString` and return these URL components; there was no Prisma import, network fetch, or SQL operation. The process environment disabled dotenv and cleared inherited direct database URL/local-Hyperdrive override variables.

Observed runtime fields:

| Field | Worker runtime observation |
|---|---|
| Hyperdrive ID | Bound by the disposable config to `1523186efbfc4628ad403fe9b58695a3` |
| Runtime hostname | `950133554db142d7c7de6a361d5ea1ea.hyperdrive.local` |
| Runtime database path | `1523186efbfc4628ad403fe9b58695a3` |
| Runtime port | `5432` (URL default/parsed port) |
| Runtime protocol | PostgreSQL |
| Credentials | Present in binding URL; values suppressed |
| Prisma / SQL | Not invoked |

The `.hyperdrive.local` suffix establishes that this hostname is a Wrangler/Hyperdrive local proxy endpoint, not the Supabase origin hostname. The path is the Hyperdrive binding identifier, not the origin database name. The probe's unique temporary directory was cleaned up after its Wrangler process stopped.

## 4. Metadata/runtime comparison

| Field | Hyperdrive metadata | Worker runtime | Result |
|---|---|---|---|
| Hyperdrive ID | `1523186efbfc4628ad403fe9b58695a3` | Config bound to `1523186efbfc4628ad403fe9b58695a3`; runtime path carries that ID | Must identify the same approved TEST resource; verified |
| Hostname | `db.vxgvcmibusurqojcasul.supabase.co` | `950133554db142d7c7de6a361d5ea1ea.hyperdrive.local` | Expected to differ: the runtime host is Wrangler's local proxy; origin host must be verified from metadata |
| Database path | `postgres` | `1523186efbfc4628ad403fe9b58695a3` | Expected to differ in Wrangler local mapping: path identifies the local Hyperdrive resource, not the origin database |
| Port | `5432` | `5432` | Equal in this run; proxy ports are runtime endpoint details and must not be used as origin identity proof |

## 5. Root cause

In `backend/test/supabase/targetGuard.cjs`, `validateSupabaseBinding` validates origin metadata correctly, but then compares the database path parsed from the runtime `connectionString` directly to `metadata.origin.database`. That equality is invalid for Wrangler's local Hyperdrive proxy mapping observed here: Wrangler exposes a local proxy hostname and sets the path to the Hyperdrive ID.

Evidence:

1. Cloudflare's read-only metadata response identifies the exact approved ID and the Supabase `postgres` origin.
2. The disposable local Worker reports the local `.hyperdrive.local` host and the exact approved Hyperdrive ID as its database path.
3. A database-free mock using the observed host/path returns the guard's “database does not match” rejection.
4. `withSupabaseTestPrisma` calls the injected Prisma factory only after `validateSupabaseBinding` succeeds. The mock confirms the factory was **not** called on this rejection.

Thus, this mismatch is a guard false negative caused by treating the proxy URL path as the origin database name. It is not evidence that the TEST Hyperdrive points to an unknown/production database. No live database identity query was made, so the actual database connection remains unverified.

## 6. Minimum fix plan (not implemented)

1. Keep all existing exact-ID, metadata-ID, Supabase-origin host, origin database, and no-Neon/no-production checks.
2. Validate runtime URL shape according to its mode:
   - For Wrangler local proxy mode, require a `.hyperdrive.local` runtime hostname and require the runtime path to equal the approved Hyperdrive ID. Do **not** compare that proxy path to `metadata.origin.database`.
   - If a direct-origin mode is ever supported, require runtime host/database to match the verified metadata host/database; do not silently infer or fall back between modes.
3. Keep Prisma construction strictly after successful validation; continue rejecting unknown hosts, Neon, production ID, missing metadata, and mismatched proxy ID.
4. Add a database-free regression case for the exact observed Wrangler proxy shape (proxy host + approved-ID path), plus negative cases for wrong proxy ID/path, Neon, production, unknown metadata, and absent configuration. Retain the “factory not invoked after guard failure” assertion.
5. Rerun the guard and existing backend tests. Only after a separately reviewed successful target check should a later phase run read-only database smoke tests.

No Hyperdrive origin, database ID, credential, or Cloudflare configuration change is proposed.

## 7. Unit and mock test results

- `node --test test/supabase/targetGuard.test.js` — **13 passed, 0 failed**.
- Additional database-free mock using the observed `.hyperdrive.local` host and approved-ID path — **reproduces current rejection**; `Prisma factory called: false`.
- No database connection, SQL, migration, Prisma validation query, or data operation was run in this phase.

The existing unit suite currently has a proxy-host case with a proxy path of `postgres`; it does not model Wrangler's actual local proxy path (the Hyperdrive ID). This explains why that suite passed while the local runner still failed.

## 8. Security status

- Only the approved TEST Hyperdrive metadata ID was queried.
- Production Hyperdrive was not queried.
- No Neon host or database was accessed.
- No database SQL or Prisma client was run.
- No credential fields, connection string, username, or password were emitted.
- The tagged `.env` file was not opened or read.
- No Hyperdrive/database config or application data was changed.
- The temporary Worker used for observation parsed the binding URL only; it did not connect to a database.

## 9. Files changed

Only this requested report was added. No source, test, runner, package, Wrangler config, schema, migration, or database files were changed in this phase.

## 10. Git status

At investigation start, the worktree already contained Phase 6C.6 changes and prior untracked reports/artifacts. The existing modified `.sqlite-shm` and `.sqlite-wal` state files were present and preserved. At completion:

- This report is the only new file from Phase 6C.6.1.
- No pre-existing user changes were reverted.
- `git diff --check` reported no whitespace errors.

## 11. Recommended next step

Review and approve the minimum guard correction in Section 6. After approval, implement only the mode-aware runtime target check and its focused safety tests. Keep all database integration tests disabled until the revised guard proves the approved ID and metadata origin while accepting only the observed Wrangler proxy mapping.

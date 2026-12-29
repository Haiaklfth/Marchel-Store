# Phase 6C.7.3 — Wrangler CLI Investigation Report

## Executive summary

**Root cause of the reported retry failure: NOT CONFIRMED.**

The current checkout has no Wrangler dependency in the backend manifest or lockfile, no repository-local Wrangler installation, no Wrangler command on PATH, and no global Wrangler package. However, the npm `_npx` cache searched by the runner currently contains Wrangler installations, and the runner's candidate-selection logic resolves one of them. The reported failure cannot be reproduced from the current filesystem state, so the historical cause remains uncertain.

## Scope and method

Read-only inspection only:

- Inspected the runner's CLI discovery and invocation code.
- Inspected `backend/package.json` and `backend/package-lock.json` for Wrangler declarations.
- Checked repository-local package and command shims, PATH command discovery, global npm installation, and the runner's npm `_npx` cache.
- Evaluated the runner's candidate-selection expression against current filesystem paths without invoking Wrangler.
- Read the dedicated authorization TEST configuration statically.
- No Worker, HTTP request, target-guard suite, Hyperdrive metadata lookup, or database operation was run during this investigation.

## Evidence

### Runner discovery and execution order

In [`backend/scripts/test-integration-supabase.ps1`](backend/scripts/test-integration-supabase.ps1), the runner:

1. Resolves `node.exe`.
2. Checks `backend/node_modules/wrangler/bin/wrangler.js`.
3. Checks repository-root `node_modules/wrangler/bin/wrangler.js`.
4. Enumerates `%LOCALAPPDATA%/npm-cache/_npx/*/node_modules/wrangler/bin/wrangler.js`, newest cache directory first.
5. Selects the first candidate that exists as a file.
6. Only after resolving Wrangler, runs target-guard tests and then invokes `wrangler hyperdrive get` for read-only metadata.

The runner does not use a `wrangler` command found on PATH; it requires one of those explicit JavaScript entry-point files.

### Current installation and dependency state

- Backend-local Wrangler package/entry point: **absent**.
- Repository-root Wrangler package/entry point: **absent**.
- Wrangler command on PATH: **absent**.
- Global npm Wrangler package: **absent**.
- `backend/package.json` dev dependency: **absent**.
- `backend/package-lock.json` root dev dependency and `node_modules/wrangler` lock entry: **absent**.

### Current npm cache state

The exact cache path currently searched by the runner contains three Wrangler package installations:

- Version `4.171.0` — entry point present.
- Version `4.170.0` — entry point present.
- Version `4.156.2` — entry point present.

Running the runner's candidate-selection logic in a read-only PowerShell expression currently finds a cache entry. The CLI itself was not invoked. These current cache observations do not prove which files or environment were visible to the earlier retry.

### Authorization TEST config

The dedicated config [`backend/wrangler.phase6c7-authorization-test.jsonc`](backend/wrangler.phase6c7-authorization-test.jsonc) statically binds its Hyperdrive variable and binding to the approved TEST ID. It contains no production Hyperdrive ID. No remote metadata was requested during this investigation.

## Root-cause analysis

The current evidence does **not** establish that the retry failed because Wrangler is universally uninstalled, because PATH is broken, or because the runner points to the wrong cache directory:

- Wrangler is not declared as a project dependency, so a repository-local install is not guaranteed.
- PATH/global discovery cannot satisfy this runner's explicit-file lookup.
- But the runner's configured `_npx` cache path currently contains valid Wrangler entry points, and the same selection logic currently finds one.

Possible historical explanations include a different process environment/cache path, a cache state that differed at retry time, a different runner copy/version, or an intermittent filesystem/environment issue. None is verified by retained evidence. Therefore the cause is **not confirmed**, and no code defect is proven.

The incident's reported early stop is consistent with the runner's order: a CLI lookup failure occurs before guard tests and metadata lookup. Accordingly, the retry did not evaluate the approved target or authorization assertions.

## Minimal safe recommendation

For reproducible local execution, the minimal durable project-level option is to add Wrangler as a pinned backend development dependency and update the package lockfile using the repository's package manager, subject to separate explicit approval. The runner can then rely on the deterministic backend-local `node_modules/wrangler/bin/wrangler.js` path. Do not use an unpinned `npx` fallback because it may download an unreviewed version during a guarded run.

No dependency or runner changes were made as part of this investigation. If the owner prefers not to add a dependency, first establish the exact user/process cache configuration used by the retry and ensure it matches the path the runner searches.

## Files inspected

- [`backend/scripts/test-integration-supabase.ps1`](backend/scripts/test-integration-supabase.ps1)
- [`backend/package.json`](backend/package.json)
- [`backend/package-lock.json`](backend/package-lock.json)
- [`backend/wrangler.phase6c7-authorization-test.jsonc`](backend/wrangler.phase6c7-authorization-test.jsonc)
- Repository/backend `node_modules` candidate paths, npm PATH/global package discovery, and the runner's current `%LOCALAPPDATA%/npm-cache/_npx` candidate paths.

## Validation and worktree status

- Current `git status --short --untracked-files=all`: **241 entries** before these two reports were created; existing modifications and untracked files were preserved.
- `git diff --check`: **PASS** before report creation; Git emitted its existing LF-to-CRLF warning for `backend/package.json`.
- No code, configuration, dependency, or runtime-state file was modified by the investigation.
- The two report files in this investigation are new deliverables and will appear as untracked files.

## Safety and final status

- No integration test or retry was run.
- No Worker was started; no HTTP request or database operation occurred.
- No Neon or Production resource was accessed.
- No dependency was installed, removed, or updated.
- No Git cleanup, staging, commit, reset, checkout, or stash was performed.
- All prior modified and untracked files were retained.

**Final status: BLOCKED — Wrangler CLI resolution failed in the single reported retry; historical root cause remains unconfirmed. This is not an authorization PASS or FAIL.**

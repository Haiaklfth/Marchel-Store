# Phase 6C.7.3 — Forged-cookie Root Cause Investigation

## Result

**ROOT CAUSE FOUND in the authorization test harness.** The PowerShell runner creates a CUSTOMER email using `phase6c73-customer-<32 hex>@example.test`, while the forged-cookie Worker had an additional identity check requiring `phase6c73_customer-<32 hex>@example.test`. The hyphen/underscore mismatch made every runner-generated forged-cookie request invalid. The Worker therefore returned HTTP 400 with `INVALID_TEST_IDENTITY` before opening Prisma, querying the fixture, signing a JWT, or setting a cookie.

The retry trace did not retain the numeric HTTP status or response body. Thus, the exact historical 400 response is not independently recoverable from the trace. However, the checked-in runner and Worker code establish the mismatch deterministically; if the retry used these source versions and the recorded runner-generated identity, its helper request necessarily took the 400 branch. No database or authorization defect is indicated by this failure.

## Evidence and request trace

1. `backend/scripts/test-integration-supabase.ps1` builds the identity with:
   - Email prefix `phase6c73-customer-`
   - Name prefix `PHASE6C73_CUSTOMER_`
   - A 32-character lowercase hexadecimal run ID.
2. The Worker’s shared `validFixtureIdentity` pattern accepts the email with a hyphen.
3. Before this fix, `createForgedRoleCookie` added a second email check using an underscore after `phase6c73`, so the runner-generated email failed that check.
4. That check returned `{ status: "ERROR", error: "INVALID_TEST_IDENTITY" }` with HTTP 400 before `withPrisma` was called.
5. The runner then failed its first assertion (`StatusCode -ne 200`). It could not reach its JSON, claim, or `Set-Cookie` assertions, and it did not send a forged cookie to `/api/admin/categories`.
6. Existing reports say CUSTOMER login, CUSTOMER `/api/orders`, and other earlier authorization scenarios passed for the same fixture. This supports that fixture creation and login worked, but does not replace the direct regex proof.

## Other branches and why they do not explain this assertion

| Response | Relevant code path | Relevance to this request |
|---|---|---|
| 400 | Forged identity fails the format/claim guard | **Confirmed for the runner’s email format before this fix.** |
| 401 | Application `requireAuth` rejects absent/invalid JWT | Not reached; helper route is handled outside the application. |
| 403 | Application `requireAdmin` rejects a non-ADMIN database role | Not reached; no forged-cookie admin request was sent. |
| 404 | Worker rejects an unlisted path | Runner uses the registered forged-cookie path. |
| 405 | Worker rejects a method other than POST on the helper | Runner sends POST. |
| 409 | Prisma lookup finds no user or identity/role does not match | Not reached before the format guard returned 400. |
| 500 | An exception occurs after target validation, including a Prisma/signing failure | Not reached on the deterministic invalid-input branch. |
| 503 | Worker environment or target validation fails | Inconsistent with the reported prior target metadata/readiness checks, though the old trace alone cannot exclude every runtime difference. |

`backend/test/supabase/targetGuard.cjs` requires the approved TEST Hyperdrive ID, verified Supabase metadata, and the expected local Hyperdrive mapping before Prisma construction. The runner’s previous authorization report says these checks passed. None of those checks can repair the independent email-format mismatch.

The actual JWT/cookie path was not the cause: it occurred after fixture lookup, which the invalid-identity branch never reached. Likewise, the application middleware’s database-role override remains an important security invariant, but it was not exercised in the failed forged-cookie scenario.

## Changes made

- `backend/test/supabase/authorizationIntegrationWorker.mjs`
  - Corrected the forged-CUSTOMER email pattern to match the runner’s hyphenated identity.
  - Extracted the validation and response logic into callable functions so its behavior can be tested using mocks without starting a Worker or constructing Prisma.
- `backend/scripts/test-integration-supabase.ps1`
  - Forged-cookie failure diagnostics now emit only the numeric HTTP status and an allowlisted safe error code, in addition to the assertion name and boolean result.
  - No response body, email, record ID, cookie, JWT, secret, or credentials are emitted by this diagnostic.
- `backend/test/supabase/authorizationIntegrationWorker.test.mjs`
  - Added local tests for runner-compatible identity validation, 400 invalid input, 409 fixture mismatch, successful test JWT/cookie generation with a mock CUSTOMER, and mocked middleware outcomes for 401, 403, and 500.

No application auth routes/middleware, schema, migrations, database target, Wrangler configuration, or production configuration were changed.

## Local test evidence

Command, run from `backend`:

```text
node --test test/supabase/authorizationIntegrationWorker.test.mjs test/supabase/targetGuard.test.js
```

Result: **24 passed, 0 failed**.

Covered cases include:

- Runner’s exact hyphenated CUSTOMER identity is accepted.
- The earlier underscore variant is rejected as HTTP 400 without invoking the mocked Prisma callback.
- A mocked nonmatching CUSTOMER fixture returns HTTP 409 and does not sign a token.
- A matching CUSTOMER fixture returns HTTP 200 and a locally verifiable HS256 test cookie.
- Missing cookie returns 401.
- Forged `ADMIN` and `OWNER` claims are replaced by the mocked database role `CUSTOMER` and denied with 403.
- A mocked Prisma lookup exception produces middleware HTTP 500.
- Target guard tests pass, including rejection of Production and non-approved targets.

Additional checks:

- `node --check` on the Worker and new test file: **PASS**.
- PowerShell parser validation of the runner: **PASS**; the script was parsed, not executed.
- `git diff --check`: **PASS**, with existing LF-to-CRLF warnings for backend package manifests.

## Audit log and safety

- Read inspected source, reports, manifests, Prisma schema/config, and Wrangler TEST config without reading `.env` or printing secret values.
- Ran only local Node unit tests with mocked Prisma and an in-memory JWT secret; no database client was constructed by the new helper tests.
- Parsed PowerShell syntax and checked source syntax/whitespace.
- Did not run the integration runner, target metadata lookup, Wrangler, a Worker runtime, HTTP requests, migrations, or database operations.
- Did not access Supabase TEST, Neon, or Production.
- Preserved all pre-existing worktree changes and generated Wrangler state; no Git cleanup, staging, or commit was performed.

## Status and next gate

The test-harness root cause is fixed and covered locally. Phase 6C.7.3 remains **BLOCKED** until a separately approved TEST-only authorization execution verifies the actual forged ADMIN and OWNER cookies are denied by the application. The earlier retry approval does not authorize another retry.

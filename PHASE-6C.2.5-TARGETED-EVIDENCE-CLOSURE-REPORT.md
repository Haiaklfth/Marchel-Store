# MARCHEL STORE — PHASE 6C.2.5
## Targeted Evidence Closure Report

**Tanggal:** 3 Desember 2026 (Asia/Bangkok)  
**Final decision:** **BLOCKED — ADDITIONAL EVIDENCE REQUIRED**  
**Scope:** Read-only checks of Cloudflare Worker version/deployment metadata, Hyperdrive metadata, frontend/repository configuration, available Vercel scope, and prior audit reports. No production database query was made.

## 1. Executive Summary

Three evidence gaps were revisited. New Cloudflare version metadata proves that active version `20ba46a8-872f-487c-8995-26fa4c63030c` has a `HYPERDRIVE` binding to production Hyperdrive ID `44ce2f5f514a4536bc892bf1c7a9030d`. This confirms the deployed version’s **binding configuration**, but not that the active script reads or uses the binding.

The exact active-version source still cannot be tied to the approximately 234-byte script content obtained earlier. The version-specific API result provides source metadata and a script ETag/resource descriptor, but no version-specific source modules. Prior analysis found the retrieved content’s digest did not match the version ETag; therefore that content cannot be asserted to be the active version’s source.

No concrete frontend production URL or production `VITE_API_URL` was found. The available Vercel team still returns no Marchel Store project/deployments, public search found no indexed match, and the repository provides only local build/config evidence. This does not rule out a deployment under another host/account or a non-indexed/private site.

The Hyperdrive production metadata was fetched again. Its host exact-matches the known Neon production endpoint and its database field remains `postgres`, conflicting with the expected Neon database `neondb`. No database query was run, so the actual database contents and application schema at `postgres` are unknown.

**Decision: BLOCKED.** The production API origin, active Worker source behavior, and intended Hyperdrive database identity are not all established. No implementation or production cutover should begin from this evidence set.

## 2. Scope and Investigation Limits

Baseline reports were reviewed: Phase 6C.2.1, 6C.2.2, 6C.2.3, 6C.2.4, and the deployment history investigation. The separately named Phase 6C.0 and 6C.2 reports were not present as files in the current repository workspace; their relevant supplied findings were retained as baseline and not re-audited.

New read-only checks performed:

- Cloudflare GET for the exact Worker deployment and version already identified as active.
- Cloudflare GET for the production Hyperdrive configuration.
- Recheck of local frontend API configuration and Git status.
- Current read-only Vercel project/team/deployment lookup in the connected scope.
- Public web search for the repository/project and direct availability check of the GitHub remote URL.

The direct GitHub page could not be fetched by the web tool and public searches returned no results. This is an access/indexing limitation, not evidence that the repository or deployment does not exist. No database connection, Worker invocation, DNS change, deployment, or write operation was performed.

## 3. Active Worker Source Verification

### Direct Cloudflare metadata

| Item | Observation | Status |
|---|---|---|
| Worker resource | `marchel-store-backend` | VERIFIED |
| Active version | `20ba46a8-872f-487c-8995-26fa4c63030c`, version number 3 | VERIFIED |
| Active deployment | Deployment `d5b18b3e-18ee-4ac0-bceb-3cf240306c56`; source `dash`; 100% allocation to the version | VERIFIED |
| Version upload source | Version metadata `source: dash`; script `last_deployed_from: dash` | VERIFIED |
| Version-specific script descriptor | Version detail returns an ETag, fetch handler metadata, compatibility date, and resources/bindings; the version response does not include retrievable module source in the fields returned | VERIFIED |
| Hyperdrive binding on the version | `HYPERDRIVE` is present and maps to ID `44ce2f5f514a4536bc892bf1c7a9030d` | VERIFIED — configuration only |
| Worker script consumes that binding | Version binding metadata alone does not show source references or runtime behavior | NOT VERIFIED |

The version ETag is an artifact descriptor, not a Git commit identifier. Cloudflare metadata does not identify a repository, branch, commit, local entry point, or build command for this Dashboard upload.

### Previously retrieved 234-byte content

Phase 6C.2.1 recorded that the unversioned/current script-content endpoint returned a short module with a basic `fetch` handler and no visible Express/Prisma/Hyperdrive imports or outbound service forwarding. That report also recorded that the script body digest did not match the active version ETag and that the content endpoint was not version-specific. Consequently:

- The content is evidence about the response from that script-content endpoint at that time.
- It is **not verified** as the exact source artifact of active version `20ba46a8-872f-487c-8995-26fa4c63030c`.
- It cannot establish that the active version is a stub, proxy, Marchel Store API, or unrelated Worker.

### Local source comparison

Local `backend/src/worker-entry.mjs` imports `worker-runtime.mjs`; the local runtime sets up Express through `cloudflare:node` and obtains PrismaPg’s connection string from `env.HYPERDRIVE`. Both Worker candidate files and `backend/wrangler.jsonc` are untracked in the current working tree. Their content is local-source evidence only; Cloudflare’s Dashboard-origin metadata and lack of commit mapping prevent attribution to the deployed version.

**Worker identity:** PARTIALLY VERIFIED as a deployed Worker resource with the stated binding; **NOT VERIFIED** as the production Marchel Store API or as code matching local source.

## 4. Frontend Production API Origin Verification

- `src/services/api.js` reads `import.meta.env.VITE_API_URL`; it does not hard-code a production API origin in the current local source. **VERIFIED locally.**
- `vite.config.js` requires `VITE_API_URL` for production build. This confirms a build-time requirement, not the value passed by a hosting provider. **VERIFIED locally; production value NOT VERIFIED.**
- Root `.env.example` and `.vercel/project.json` were not found in the prior/current repository checks. The local `vercel.json` is untracked and only describes SPA fallback; it is not deployment evidence.
- The connected Vercel scope lists one team; a search for `marchel` returns zero projects and the team deployment query returns zero deployments. This is **NOT FOUND in the connected scope**, not a universal proof of no Vercel project.
- Public web search returned no indexed result for the exact repository/project queries. The web tool could not fetch the direct GitHub repository URL. This cannot rule out a private/unindexed repo or other hosting.
- A local `dist` artifact was previously inspected and includes `localhost`; no evidence links it to a production site. Treat it as local artifact only.
- Cloudflare workers.dev metadata identifies an allocated Worker endpoint, but no production frontend build variable or browser/request trace ties the frontend to that endpoint.

**Frontend production URL:** NOT VERIFIED.  
**Production `VITE_API_URL`:** NOT VERIFIED.  
**Frontend points to `marchel-store-backend`:** NOT VERIFIED.

Minimum required evidence: identify the actual storefront hosting project/domain, then inspect the production deployment’s build configuration or a live browser network request and record only the API scheme/host/path. Do not disclose any token or credential.

## 5. Hyperdrive Database Identity Verification

Fresh Cloudflare GET metadata for production Hyperdrive:

| Field | Observed | Status |
|---|---|---|
| Hyperdrive ID | `44ce2f5f514a4536bc892bf1c7a9030d` | VERIFIED |
| Worker binding in active version | `HYPERDRIVE` → same ID | VERIFIED |
| Origin provider/host | Neon; exact match to the previously known Neon production endpoint (hostname not repeated here) | VERIFIED for endpoint equality |
| Port | `5432` | VERIFIED |
| Database metadata | `postgres` | VERIFIED |
| Expected Neon database | `neondb` | VERIFIED from project baseline |
| Match of database name | `postgres` ≠ `neondb` | CONFLICTING EVIDENCE |
| Actual database contents/schema | Not inspected; production database query prohibited | NOT VERIFIED |

No evidence found explains why the Hyperdrive origin database field is `postgres`. The metadata proves what Hyperdrive is configured to request; it does not prove the target database contains Marchel Store objects or is the database used by production application requests. Resolve this with read-only confirmation from the authorized Cloudflare/Neon configuration owner. Do not change the origin as part of this phase.

## 6. Evidence Matrix

| Area | Temuan | Status | Bukti | Kekurangan |
|---|---|---|---|---|
| Worker deployment identity | Worker `marchel-store-backend` has an active version and a deployment record | VERIFIED | Cloudflare deployment/version GET | Resource name alone does not identify its business function |
| Active version and Hyperdrive binding | Active version includes binding `HYPERDRIVE` to the production Hyperdrive ID | VERIFIED | Version detail resource binding metadata | Does not prove deployed script references/uses binding |
| Active version source code | Exact source body for that version not returned by version detail | NOT VERIFIED | Version detail contains descriptor/ETag but not source module body; prior script content endpoint not version-specific | Need version-scoped source/artifact export or Cloudflare-supported provenance connecting content hash to version ETag |
| 234-byte script association | Previously retrieved content digest did not match the active version ETag; content endpoint not version-scoped | NOT VERIFIED | Phase 6C.2.1 report plus current active-version metadata | Need exact content for version 20ba… and integrity/hash association |
| Local Worker source mapping | Local entry/runtime describes Express + PrismaPg + Hyperdrive but remains untracked | NOT VERIFIED | Current repository and Git status | Need build artifact/commit or exact source hash mapping to Cloudflare version |
| Frontend production URL | No verified production storefront URL found | NOT VERIFIED | Repository, connected Vercel scope, web search | Need owner’s hosting project/domain or live URL |
| Production `VITE_API_URL` | Production build value unavailable | NOT VERIFIED | Local source references variable; no hosting build env evidence | Need sanitized production build setting/network request |
| Frontend → Worker edge | Worker endpoint is allocated but frontend linkage absent | NOT VERIFIED | Worker metadata; no frontend deployment or browser trace | Need production browser/API request evidence or hosting env mapping |
| Hyperdrive host and port | Origin host matches known Neon endpoint; port 5432 | VERIFIED | Fresh Hyperdrive metadata compared internally with known endpoint | Metadata does not independently encode Neon project/branch ID |
| Hyperdrive database name | Observed `postgres`; expected `neondb` | CONFLICTING EVIDENCE | Fresh Hyperdrive GET vs known Neon target | Need authorized read-only config-owner explanation; no DB query was done |
| End-to-end production path | Cannot connect frontend, Worker source, binding use, and intended DB with current evidence | NOT VERIFIED | Gaps above | Need all three evidence closures before implementation approval |

## 7. Unresolved Gaps

1. A source/module artifact tied specifically to active Worker version `20ba46a8-872f-487c-8995-26fa4c63030c`, including a verifiable hash/ETag relationship.
2. A Git commit/build artifact reference for that Worker version, or explicit confirmation that the Dashboard-uploaded source has no repository provenance.
3. Actual frontend production hosting project/domain and production `VITE_API_URL` origin.
4. A direct evidence chain showing whether the live frontend sends requests to this Worker.
5. Confirmation why Hyperdrive is configured with database `postgres` while the expected Neon source database is `neondb`, and confirmation of intended branch/project mapping.

These are evidence/access gaps. No code workaround can establish them safely.

## 8. Working Tree Preservation

Git status immediately before investigation:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **41**
- Total status entries: **98**

Git status immediately after investigation/report creation:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **42**
- Total status entries: **99**

The only status-count increase is this requested new report. All existing modified and untracked files were preserved. No source/configuration file was edited.

Cloudflare checks were GET-only. No database was queried or changed. No Worker, Hyperdrive, DNS, environment, deployment, or hosting resource was modified. No secrets or connection strings were included in this report.

## 9. Final Decision

# BLOCKED — ADDITIONAL EVIDENCE REQUIRED

The active version’s Hyperdrive binding is VERIFIED, but its source/runtime behavior is NOT VERIFIED. The frontend production API origin remains NOT VERIFIED. Hyperdrive’s origin database name conflicts with the expected `neondb` target. These gaps prevent a reliable end-to-end production architecture conclusion and therefore do not yet support moving to implementation approval.

**Minimum next action:** obtain (a) version-specific Worker source/artifact provenance, (b) frontend production domain and sanitized `VITE_API_URL` origin, and (c) authorized confirmation of the intended Hyperdrive origin database. Then reconcile those facts in a short targeted review; do not repeat prior broad audits.

Neon remains the production database. Supabase remains the migration target. No cutover or architecture change was made.

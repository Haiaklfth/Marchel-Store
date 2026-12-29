# MARCHEL STORE — PHASE 6C.2.4
## Deployment State & Target Runtime Decision

**Tanggal:** 3 Desember 2026 (Asia/Bangkok)  
**Phase status:** **VERIFIED** untuk audit repository lokal; **UNKNOWN** untuk status deployment end-to-end; **BLOCKED** untuk production readiness/cutover.  
**Perubahan:** Laporan ini saja. Source, konfigurasi, hosting, Worker, Hyperdrive, database, dan deployment tidak diubah.

## 1. Executive Summary

Repository memuat frontend React/Vite, backend Express untuk Node, dan kandidat entry point Cloudflare Worker yang menjembatani Express, Prisma Client, PrismaPg, dan Hyperdrive. Jalur lokal Node tersedia melalui `backend/src/server.js`; jalur Worker tersedia pada `backend/src/worker-entry.mjs` dan `backend/src/worker-runtime.mjs`. Kedua jalur belum dapat dibuktikan sebagai source runtime aplikasi yang benar-benar menerima production traffic.

Cloudflare metadata sebelumnya membuktikan resource bernama `marchel-store-backend` pernah di-deploy dari Dashboard pada 3 November 2026, dengan satu version menerima 100% traffic Worker. Itu membuktikan deployment resource Worker, **bukan** deployment aplikasi end-to-end. Script singkat yang pernah diambil dan source lokal yang tidak terlacak belum dapat dikaitkan secara meyakinkan dengan active version. Frontend production URL dan nilai build `VITE_API_URL` juga belum diketahui.

**Rekomendasi target runtime: Cloudflare Workers + Express + Prisma ORM 7/PrismaPg + Hyperdrive**, bersyarat. Ini paling selaras dengan arsitektur yang sudah disepakati, resource Cloudflare yang tersedia, dan pengujian non-production Hyperdrive → Supabase Direct yang berhasil. Rekomendasi ini tidak menyatakan Worker production saat ini adalah API aplikasi. Sebelum implementasi/cutover, wajib membuktikan provenance Worker, nilai API origin frontend production, menyelesaikan mismatch database Hyperdrive (`postgres` vs target Neon `neondb`), dan memvalidasi lifecycle runtime pada source yang dipilih.

Neon tetap database production; Supabase tetap target migrasi non-production sampai seluruh gate selesai dan cutover disetujui terpisah.

## 2. Previous Evidence Baseline

Baseline dipakai tanpa mengulang audit sebelumnya:

- Cloudflare Worker deployment `marchel-store-backend` terakhir tercatat dari Dashboard pada 2026-11-03; version `20ba46a8-872f-487c-8995-26fa4c63030c` menerima 100% traffic Worker dalam metadata yang diperiksa.
- Source Worker yang pernah diambil berukuran sekitar 234 byte; hubungannya dengan version aktif tidak terbukti.
- Frontend production domain dan `VITE_API_URL` belum ditemukan; Vercel team yang terhubung tidak mempunyai project/deployment Marchel Store.
- Hyperdrive production host cocok dengan endpoint Neon yang diketahui, tetapi metadata origin menyebut database `postgres`, bukan database yang diharapkan `neondb`.
- Phase 6B menguji Hyperdrive test → Supabase Direct. Sepuluh GET 200 dilaporkan pengguna, dan satu request tambahan memiliki response dan event cleanup dengan ID cocok. Sembilan cleanup dari batch lama tetap NOT VERIFIED. Concurrency dan traffic production belum diuji.
- Laporan bernama Phase 6C.0 dan 6C.2 tidak tersedia sebagai file terpisah pada root workspace yang diperiksa; fakta baseline yang disediakan pengguna dan laporan Phase 6C.1/6C.2.1–6C.2.3 digunakan.

## 3. Current Repository Architecture

### Source yang ditemukan

| Komponen | Bukti aktual repository | Status |
|---|---|---|
| Frontend entry | `src/main.jsx` membuat React root, memasang provider dan `App`; memanggil `getProducts()` pada startup. | VERIFIED lokal |
| Frontend API | `src/services/api.js` membuat Axios client dari `import.meta.env.VITE_API_URL`; production build/error mensyaratkan nilai tersebut. | VERIFIED lokal; nilai production NOT VERIFIED |
| Node server | `backend/src/server.js` memuat dotenv, mengimpor `./prisma` dan `./app`, lalu menjalankan `app.listen`. Host default loopback pada mode lokal; production/PORT path menggunakan `0.0.0.0`. | VERIFIED lokal |
| Express app | `backend/src/app.js` membuat Express, CORS, JSON middleware, dan mendaftarkan route auth/order/admin/product/category serta health/database-check. | VERIFIED lokal |
| Node Prisma factory | `backend/src/prisma.js` membuat satu Prisma Client pada module load melalui `createPrismaClient(process.env.DEVELOPMENT_DATABASE_URL)`. Factory di `backend/src/prismaClient.js` menggunakan `PrismaPg` dan `@prisma/client`. Node shutdown memanggil `$disconnect()`. | VERIFIED lokal |
| Worker entry | `backend/src/worker-entry.mjs` mengimpor dan mengekspor default `worker-runtime.mjs`. | VERIFIED lokal; untracked |
| Worker runtime candidate | `backend/src/worker-runtime.mjs` membangun Express server memakai `httpServerHandler` dari `cloudflare:node`; mengambil PrismaPg client dari factory yang sama, dengan koneksi dari `env.HYPERDRIVE.connectionString`. Handler dan client dibuat sekali melalui module-scope `workerHandlerPromise`; tidak ada `$disconnect()` atau `ctx.waitUntil()` pada file tersebut. | VERIFIED lokal; untracked; production use NOT VERIFIED |
| CommonJS Worker alternative | `backend/src/worker.js` juga mengekspor Worker, membangun Express/PrismaPg/Hyperdrive, dan menyimpan handler promise pada module scope. | VERIFIED lokal; alternatif/production use NOT VERIFIED |
| Wrangler | `backend/wrangler.jsonc` menyebut `src/worker-entry.mjs`, Worker `marchel-store-backend`, dan Hyperdrive production ID yang dikenal. File berstatus untracked; kesamaan dengan deployment artifact tidak terbukti. | VERIFIED lokal; provenance NOT VERIFIED |
| Dependencies | Root package menggunakan React/Vite; backend memakai Express 5, Prisma/Client 7.10.1, `@prisma/adapter-pg`, `pg`, dan juga `@prisma/adapter-neon`. | VERIFIED dari manifests lokal |
| Prisma CLI | `backend/prisma.config.ts` memakai `DATABASE_URL`; `prisma.production.config.ts` memvalidasi target CLI khusus Neon direct. File-file ini adalah konfigurasi migration/CLI, bukan bukti target koneksi runtime production. | VERIFIED lokal |

### Diagram arsitektur source saat ini

```mermaid
flowchart LR
  Browser[React + Vite]
  ApiConfig[Axios: VITE_API_URL]
  NodeServer[Node server.js]
  NodeApp[Express app.js]
  NodePrisma[Prisma singleton: prisma.js]
  WorkerEntry[worker-entry.mjs]
  WorkerRuntime[worker-runtime.mjs candidate]
  WorkerApp[Express via cloudflare:node]
  PgFactory[createPrismaClient / PrismaPg]
  HdBinding[env.HYPERDRIVE]
  HdProd[Production Hyperdrive]
  Neon[(Neon endpoint; metadata DB field postgres)]
  ApiUnknown[Production API deployment unknown]

  Browser --> ApiConfig --> ApiUnknown
  NodeServer --> NodeApp --> NodePrisma --> PgFactory
  WorkerEntry --> WorkerRuntime --> WorkerApp --> PgFactory
  WorkerRuntime --> HdBinding --> HdProd --> Neon
```

Solid lines show code/config relationships in local files or metadata already recorded. The browser-to-production API edge and deployed source-to-Worker edge remain unverified. The Node database URL selected by `prisma.js` is the development-named environment variable; no claim is made about its deployed value.

## 4. Worker Identity Findings

**Classification: D — UNKNOWN / tidak dapat diidentifikasi dari bukti yang tersedia.**

Positive evidence:

- A Cloudflare Worker resource named `marchel-store-backend` exists and has deployment/version metadata.
- The local untracked Wrangler configuration uses that name and an `HYPERDRIVE` binding.
- Local Worker candidate source routes requests through Express and PrismaPg.

Missing link:

- Deployment metadata says Dashboard source and has no verified Git commit/artifact mapping.
- The retrieved ~234-byte script was not proven to be the exact full active version source. Its small size does not alone prove whether it is a stub, forwarding Worker, or another artifact.
- Local `worker-entry.mjs`, `worker-runtime.mjs`, `worker.js`, and `wrangler.jsonc` are untracked. Names and resource binding do not establish that these exact files were deployed.
- No evidence ties the frontend’s `VITE_API_URL` to this Worker.
- No new evidence establishes that the active Worker implements Marchel Store route/API behavior.

Therefore A/B/C are not supportable; retain **D / UNKNOWN**. Do not call it a confirmed Marchel Store API, placeholder, or unrelated Worker.

## 5. Deployment State Classification

**End-to-end application production state: UNKNOWN.**

| Layer | Status | Reason |
|---|---|---|
| Local frontend and Node development path | VERIFIED | Vite scripts and Node `start`/`dev` scripts exist; source has localhost defaults for local use. |
| Cloudflare Worker resource deployed | VERIFIED | Cloudflare deployment metadata; this is resource-level evidence. |
| Frontend deployed to a public host | NOT VERIFIED | No production domain/build metadata/artifact provenance found. |
| Backend API accepting Marchel Store production requests | NOT VERIFIED | Worker identity/source and frontend API origin are not connected by evidence. |
| Full frontend → API → database production chain | NOT VERIFIED | No end-to-end traffic/config proof. |

It is inaccurate to say “only localhost” because a Worker deployment exists; it is also inaccurate to say the complete application is in production. The correct outcome is an unresolved deployment state.

## 6. Runtime Comparison

| Criteria | Cloudflare Workers | Node.js hosting |
|---|---|---|
| Express compatibility | Cloudflare documents Express on Workers with `nodejs_compat`; local project has an Express bridge using `node:http` and `cloudflare:node`. Documentation establishes platform support, not this app’s deployed success. [Cloudflare Express on Workers](https://developers.cloudflare.com/workers/tutorials/deploy-an-express-app/) | Native match for `backend/src/server.js` and Express 5. Existing local `start`/`dev` scripts work along this shape; production host is not identified. |
| Prisma ORM 7 | Prisma’s v7 guide documents Workers, `nodejs_compat`, Prisma Client and `@prisma/adapter-pg`. New Client per request is the documented model for edge/Workers. [Prisma ORM 7 Workers guide](https://www.prisma.io/docs/guides/v7/deployment/cloudflare-workers) | Native long-running Node process shape; project already has a PrismaPg factory and singleton per Node process. This deployment is not verified. |
| PostgreSQL connectivity | Hyperdrive supports PostgreSQL connection pooling for Worker invocations; this project’s isolated test path to Supabase Direct succeeded with read-only checks. Production destination remains Neon and its database-name metadata mismatch is unresolved. [Hyperdrive lifecycle](https://developers.cloudflare.com/hyperdrive/concepts/connection-lifecycle/) | PostgreSQL is used by existing backend/Prisma code. A suitable direct/pooler URL and host environment are not verified. |
| Hyperdrive integration | Native and already represented in a Worker binding; test config separate from production. | Not part of a normal Node host path; would require direct/pooler connection or another proxy, and there is no evidence a Node host is provisioned. |
| Connection lifecycle | Worker invocation lifetime differs from a persistent server. Cloudflare recommends clients created in handlers and relies on Hyperdrive pooling; the current local Worker candidate caches the Express handler/Prisma Client at module scope, so it diverges from that guidance. | Reuse one Prisma Client per long-lived process, with graceful shutdown; Node path currently does this and calls `$disconnect()` on SIGINT/SIGTERM. |
| Environment separation | Requires distinct Wrangler environments/bindings/secrets and strict separation of test/prod Hyperdrive. Config files exist, but active production mapping and complete isolation are not proven. | Requires separate environment variables/secrets and distinct deployment environments; no Node hosting project/config is found. |
| Deployment complexity | Lower alignment cost because Worker/Hyperdrive resources and a test setup already exist; source provenance and production origin remain blockers. | Requires choosing/provisioning and securing an application host, API domain, build/deploy pipeline and database connectivity. No project evidence identifies one. |
| Debugging/observability | Cloudflare metadata and logs are available in principle; Phase 6B had intermittent 1101s and incomplete cleanup evidence. | Conventional process logging/debugging; chosen provider, logs, metrics and alerting are unknown. |
| Cost | Actual usage, plan limits and incremental costs have not been verified; no cost advantage is asserted. | No provider/plan/usage baseline exists; cost is UNKNOWN. |
| Rollback | Can retain Neon and separate test resources, but switching Hyperdrive/Worker is a production change requiring an approved runbook and data reconciliation. | Requires retaining old runtime, DNS/config rollback and handling writes after cutover. No Node host exists to roll back to. |

## 7. Database Connection Architecture

### Cloudflare Worker candidate

```mermaid
flowchart LR
  Request[HTTP request] --> Worker[Worker fetch invocation]
  Worker --> Express[Express handler]
  Express --> Client[Per-invocation Prisma Client]
  Client --> Adapter[PrismaPg / pg adapter]
  Adapter --> HD[Hyperdrive binding]
  HD --> Pool[Hyperdrive origin pool]
  Pool --> PG[(PostgreSQL over TLS)]
```

Cloudflare documents that a Worker database client should be created within each invocation, and Hyperdrive preserves/reuses origin connections in its managed pool; the edge-side connection is cleaned up when the invocation ends. [Cloudflare connection lifecycle](https://developers.cloudflare.com/hyperdrive/concepts/connection-lifecycle/). Prisma ORM 7’s Cloudflare guide likewise describes a new client per request. [Prisma v7 guide](https://www.prisma.io/docs/guides/v7/deployment/cloudflare-workers)

Implication: the current `worker-runtime.mjs` module-level `workerHandlerPromise` encloses an Express handler and a single Prisma client for reuse across requests. That is appropriate neither to assume safe nor to adopt as production lifecycle without validation; it differs from the current official Workers/Hyperdrive guidance. Prior per-request experiment offers evidence of successful reads, but only one lifecycle cleanup has direct matching event evidence; 9 prior cleanup outcomes remain NOT VERIFIED, and concurrency was not tested. Do not treat those tests as resolving production behavior.

For a Worker target, recommendation is to construct request-scoped Prisma client/adapter in the invocation path and let the Worker/Hyperdrive lifecycle release the invocation connection as documented, unless PrismaPg-specific validation demonstrates a required teardown pattern. Keep cleanup semantics explicit in diagnostics and validate sequential, concurrent, timeout, and error paths in non-production. Do not add an unmanaged pool in module scope.

### Node.js candidate

```mermaid
flowchart LR
  Request[HTTP request] --> Server[Persistent Node process]
  Server --> Express[Express app]
  Express --> Prisma[One Prisma Client per process]
  Prisma --> PrismaPg[PrismaPg]
  PrismaPg --> DB[(Configured PostgreSQL endpoint)]
  Server --> Shutdown[Graceful SIGINT/SIGTERM]
  Shutdown --> Disconnect[$disconnect]
```

The local Node implementation already follows a singleton-per-process and graceful-disconnect pattern. But `backend/src/prisma.js` selects `DEVELOPMENT_DATABASE_URL`, so using this exact server as a production Node backend would require a reviewed runtime-target selection/configuration change; actual environment values are not inspected. A Node host would not automatically use Cloudflare Hyperdrive.

### Migration/runtime permissions and environment

- Runtime application role should be least-privileged and separate from migration/owner credentials. Actual role grants for the target runtime are outside this audit and NOT VERIFIED here.
- Prisma migration CLI configuration and runtime client configuration are separate concepts. `prisma.production.config.ts` is guarded to a Neon direct target; it does not configure the Worker runtime and is not a Supabase migration plan.
- SSL/TLS should remain required for remote PostgreSQL. Phase 6B verified SSL on the isolated Supabase test route only, not on a production Worker route.
- Production Hyperdrive metadata currently has database name `postgres` while expected Neon source database is `neondb`; do not use this configuration as evidence that the intended source database was reached. No production DB query was run.
- Connection limits, adapter pool behavior, request timeout, and concurrency capacity must be measured/validated in non-production before using Supabase as production origin.

## 8. Recommended Target Runtime

**RECOMMENDED (conditional): Cloudflare Workers serving the existing Express app, with Prisma ORM 7 + PrismaPg through Hyperdrive.**

Reasons:

1. It matches the project architecture previously agreed and existing Cloudflare Worker/Hyperdrive resources.
2. Express on Workers is an officially documented option with `nodejs_compat`; Prisma ORM 7 documents the `@prisma/adapter-pg` Worker route.
3. A separate Hyperdrive test has already connected to Supabase Direct and produced the expected read-only database identity, SSL, table inventory and row counts (with the documented lifecycle-evidence limitation).
4. Choosing a new Node host would create a platform/deployment change with no relevant existing project resource or hosting evidence, and the local Node Prisma file currently selects a development-named DB variable.

This is a **target design decision**, not a verification of the current Worker identity or an approval to implement/deploy/cut over. If the active Cloudflare Worker proves to be unrelated or production Worker source cannot be recovered, retain this target only after explicit owner confirmation that Cloudflare is the intended host; otherwise compare Node hosts as a separate infrastructure decision.

## 9. Target Architecture Diagram

```mermaid
flowchart LR
  Browser[React + Vite] -->|HTTPS API; production VITE_API_URL| ApiHost[Confirmed API origin — prerequisite]
  ApiHost --> Worker[Cloudflare Worker / Express]
  Worker -->|per invocation| Prisma[Prisma ORM 7 Client]
  Prisma --> Adapter[PrismaPg]
  Adapter --> Binding[HYPERDRIVE binding]
  Binding --> Pool[Cloudflare Hyperdrive pool]
  Pool -->|TLS| Supabase[(Supabase PostgreSQL target)]

  Cli[Migration / reconciliation tooling]
  Cli -->|separate migration credential; approved process| Supabase
  Neon[(Neon production / fallback)] -. retained until cutover approved .-> Hold[No production routing change yet]
```

`ApiHost` is intentionally a prerequisite, not a named domain. Supabase remains non-production until cutover approval; the current production runtime continues to use Neon.

## 10. File Impact Analysis

No files were modified in this phase. These are candidates only for later, separately approved implementation:

| File | Current role | Possible future action | Priority / status | Risk |
|---|---|---|---|---|
| `backend/src/worker-entry.mjs` | Worker module entry importing `worker-runtime.mjs`. | Keep if this is the selected and provenance-verified production entry; otherwise use actual deployed source path. | Required only after source identity verification | Wrong entry could deploy an unrelated or incomplete runtime. |
| `backend/src/worker-runtime.mjs` | Untracked Worker candidate, Express bridge and module-scoped Prisma/handler promise. | Refine request lifecycle, env access, and error handling only after approval and tests. | Required if chosen source; provenance unknown | Lifecycle/concurrency, stale environment/client, timeouts. |
| `backend/src/worker.js` | Alternate CommonJS Worker candidate, also module-scope handler/client. | Determine whether obsolete/used; do not edit until provenance known. | Unknown / likely no change pending proof | Editing unused alternate source creates divergence. |
| `backend/src/prismaClient.js` | Shared PrismaPg factory used by Node and Worker candidates. | Probably no architectural rewrite; only adjust if tests show adapter-specific need. | Optional/conditional | A shared change affects both runtimes. |
| `backend/src/prisma.js` | Node module singleton, always sourced from `DEVELOPMENT_DATABASE_URL`. | If Node is selected for production, explicitly separate dev/test/prod URL selection. | Required for Node production target; not required by Worker target | Accidental development DB use or wrong target. |
| `backend/src/server.js` | Starts persistent Node Express app and disconnects on shutdown signals. | No change for local development; conditional host/graceful shutdown adaptation only if Node hosting selected. | Conditional | Host binding, shutdown behavior, environment mismatch. |
| `backend/src/app.js` | Shared Express routes, CORS and health/database checks. | Prefer no change; only runtime adapter changes if validated necessity exists. | No change expected | API/CORS behavior regression if modified. |
| `backend/wrangler.jsonc` | Untracked Worker name, entry and production Hyperdrive binding. | Confirm environment separation; update target binding only in cutover phase after approval. | Conditional; production config locked | Could redirect production DB or traffic. |
| `backend/wrangler.phase6b*.jsonc` | Isolated test configs. | Retain as test-only; optionally parameterize only after approval. | No change expected for current audit | Accidentally targeting production binding. |
| `backend/prisma.config.ts` | Default Prisma CLI config. | Clarify dev/test/production CLI target only if a migration workflow is approved. | Conditional | CLI accidentally operates on wrong DB. |
| `backend/prisma.production.config.ts` | Guarded Neon direct migration CLI configuration. | Create/review separate Supabase migration path only in migration phase; preserve Neon guard. | Conditional | Applying migration to wrong target. |
| `backend/prisma/schema.prisma` | Shared PostgreSQL models and generated client source. | No change expected if schema remains compatible; change only after schema comparison. | No change expected | Schema/migration drift or unintended data model change. |
| `src/services/api.js` | Axios base URL via `VITE_API_URL`, credentials enabled. | No code change expected once verified deployment environment supplies the right API origin. | Verify only; edit conditional | Browser directs to wrong API or cookie/CORS issues. |
| `vite.config.js` | Requires `VITE_API_URL` in production build. | No change expected; ensure hosting build env is configured. | Verify only | Build failure or wrong API endpoint. |
| Hosting environment settings | Production `VITE_API_URL`, Worker secrets/bindings and domains not found/verified. | Configure in verified hosting account only after approval. | Required operational setup | Secret exposure, wrong environment, production outage. |

## 11. Risk Register

| ID | Risk | Impact / likelihood | Mitigation | Evidence still needed |
|---|---|---|---|---|
| R1 | Deployed Worker does not map to local Express/Prisma source. | Critical / medium | Obtain exact active Worker artifact/source association and build provenance before code changes. | Active version source/module metadata, commit or artifact hash, deployment trail. |
| R2 | Frontend production has no identified domain or API origin. | Critical / medium | Inspect actual storefront hosting deployment and production `VITE_API_URL`; correlate with API request origin. | Hosting account/project, live URL, build environment evidence. |
| R3 | Production Hyperdrive host maps to expected Neon endpoint but DB metadata says `postgres`, not `neondb`. | Critical / medium | Resolve intended database name with Cloudflare + Neon config owners using metadata only; no mutation until confirmed. | Confirmed intended origin database and branch mapping. |
| R4 | Worker singleton Prisma/Express handler may be reused across invocation contexts. | High / medium | Follow Workers invocation-scoped client guidance; validate adapter lifecycle and concurrent/error paths in isolated test. | Full diagnostic lifecycle IDs, concurrency and timeout tests using selected source. |
| R5 | Supabase data may be stale relative to Neon after the 1 Dec 2026 backup. | Critical / high | Compare current source/target and prepare approved synchronization/final backup before cutover. | Fresh source snapshot/reconciliation plan and owner approval. |
| R6 | Test successes do not cover full API, auth, checkout or production traffic. | High / medium | Run isolated API compatibility tests with safe test fixtures; do not write into production. | Full endpoint coverage, CORS/cookie checks, failure/latency evidence. |
| R7 | Environment isolation is incomplete/unknown. | High / medium | Explicitly separate Wrangler dev/test/preview/prod bindings and secrets; validate target identity before tests. | Effective deployed environment configuration; no secrets in report. |
| R8 | Node server runtime uses `DEVELOPMENT_DATABASE_URL`. | High if Node chosen / medium | Do not expose this exact runtime as production without an approved target-selection fix and tests. | Hosting env names/values verified locally in provider UI (values must not be disclosed). |
| R9 | Rollback routing to Neon after Supabase accepts new writes can lose/diverge data. | Critical / medium | Define write freeze or bidirectional/reconciliation strategy and data authority before rollback; retain Neon unchanged. | Cutover runbook and post-cutover write reconciliation design. |
| R10 | Cloudflare/Supabase connection pool or limits may be exhausted at concurrency. | High / unknown | Establish safe pool limits, load/concurrency tests, monitoring and stop thresholds in non-production. | Actual plan limits, observed peak concurrency and pool metrics. |
| R11 | `VITE_API_URL` and credentialed cookie/CORS origins may disagree. | High / unknown | Verify API origin, `FRONTEND_URL`, HTTPS and cookie attributes together before live traffic. | Production env values and browser/API trace, sanitized. |

### Blocker vs optional

**Wajib sebelum production cutover:** R1, R2, R3, R5, R6, R7, R9, and confirmation of R4/R10 lifecycle/capacity. Also a final verified backup and an explicit cutover/rollback approval.

**Improvement after blockers:** richer dashboards/alerts, cost optimization and provider comparison beyond current no-cost assumptions. These are not a reason to alter production now.

## 12. Next Phase Roadmap

| Phase | Objective and scope | Likely files/resources | Dependencies and acceptance criteria | Risks / approval gate |
|---|---|---|---|---|
| 6C.2.5 — Runtime/source confirmation | Confirm whether Cloudflare is intended host; obtain active Worker artifact provenance, frontend host and API origin; resolve Hyperdrive DB name mismatch. | Cloudflare Dashboard metadata; actual frontend hosting; repository artifact records. No source changes. | Active Worker source/entry linked to artifact or explicitly identify current Worker as unrelated; verified frontend URL and API origin; intended Neon DB/branch confirmed. | Read-only investigation only; owner access to hosting/Cloudflare may be needed. No implementation approval requested here. |
| 6C.3.0 — Runtime source preparation | Select the exact Worker source and prepare minimal request-scoped lifecycle plan; preserve Node path for development. | `worker-entry.mjs`, `worker-runtime.mjs`, possibly `prismaClient.js`, Wrangler test config. | Reviewed diff and architecture plan; no production source/config change; tests can use isolated Hyperdrive. | Requires explicit code-change approval. |
| 6C.3.1 — Prisma lifecycle implementation | Implement only approved invocation-scoped Worker lifecycle, safe cleanup/error diagnostics and environment binding validation. | Selected Worker runtime/factory, test harness. | Sequential, failure-path and controlled-concurrency tests pass; each diagnostic lifecycle event correlates; no singleton pool reused across invocations if contrary to documented model. | Explicit source-change approval; no production deploy. |
| 6C.3.2 — Environment separation | Define local, test, preview and production target contracts; ensure test config cannot bind production Hyperdrive and runtime role least privilege. | Wrangler configs, secret/binding inventory, example docs if approved. | Target identity assertions pass; test config uses only isolated resource; no secrets in repo. | Cloud configuration changes require explicit approval; do not change live settings during planning. |
| 6C.3.3 — Non-production Supabase Hyperdrive validation | Exercise chosen Worker source through test Hyperdrive with read-only requests, TLS, repeated and controlled concurrent queries. | Test Worker and test Hyperdrive `1523186efbfc4628ad403fe9b58695a3`; Supabase read-only access. | All runs identify Supabase, SSL and expected schema/counts; errors and cleanup are correlated; capacity and timeouts meet agreed thresholds. | No writes unless separately approved and isolated fixtures confirmed. Never use production binding. |
| 6C.3.4 — Application API compatibility | Validate API reads/auth flows and test-only writes for user/cart/order in an isolated clone or fixture environment, if approved. | Worker test, frontend test build/config, test DB. | Contract, cookies/CORS, product/category/order reads and auth behavior pass; test writes isolated and cleaned by approved method. | User data and writes protected; explicit approval for any writes. |
| 6C.4 — Data reconciliation | Determine Neon changes since 1 Dec 2026 backup and plan final logical sync. | Neon source metadata/read-only queries; backup target outside repo; Supabase target. | Reconcile full rows/keys/checksums and migration history; final backup verified; sync plan preserves source IDs/data. | Backup or sync operations need explicit approval; no overwrite of target data. |
| 6C.5 — Production readiness | Confirm runtime source, API origin, exact Hyperdrive target, data state, security, monitoring, backup, and rollback. | Cloudflare/hosting metadata; approved runbook; no change until gate. | No critical blocker; test evidence complete; database identity verified; owner signs cutover plan. | **GO/NO-GO review only**, not cutover authorization. |
| 6C.6 — Controlled production cutover | Switch approved production connection/traffic to Supabase in a controlled window and verify. | Production Hyperdrive binding/connection setting, Worker deployment, frontend API configuration only if required. | Explicit approval naming resources/actions; staged deployment; read-only smoke and agreed minimal transaction checks; rollback trigger defined. | Explicit separate approval for every production config/deploy/database operation; Neon retained. |
| 6C.7 — Post-cutover monitoring and rollback readiness | Monitor errors, latency, auth/orders, pool/connection health and data consistency; preserve rollback path. | Cloudflare metrics/logs, Supabase metrics, runbook. | Monitoring window and thresholds pass; no unexplained data divergence; rollback decision documented. | If Supabase receives writes, rollback to Neon requires write freeze/reconciliation first; routing rollback alone is unsafe. |

Approval checkpoints are separate: source edits, non-production writes, any migration/synchronization, production Hyperdrive/Worker changes, deployment, routing, and resource/cost changes each require explicit approval at the phase where they occur.

## 13. Approval Requirements

This phase performs no implementation and requests no approval for changes. To proceed safely, the next required evidence is operational: the owner should identify the hosting account/project and storefront domain, then provide sanitized evidence for production `VITE_API_URL`; Cloudflare should provide the active Worker artifact/entry provenance and confirm the intended origin database name. No password or secret is needed for those facts.

After these blockers resolve, ask separately for approval before code edits. Any production migration, Hyperdrive change, Worker deployment, routing change, or database synchronization also needs its own explicit approval.

## 14. Final Status

- **Current repository architecture:** VERIFIED locally.
- **Cloudflare Worker resource deployment:** VERIFIED from prior Cloudflare metadata.
- **Worker identity as Marchel Store production API:** UNKNOWN / NOT VERIFIED.
- **End-to-end frontend-to-production-API deployment:** NOT VERIFIED.
- **Target runtime recommendation:** RECOMMENDED conditionally — Cloudflare Workers + Express + Prisma 7/PrismaPg + Hyperdrive.
- **Production readiness/cutover:** BLOCKED.
- **Database state:** Neon remains production; Supabase remains the migration target; no database was queried or changed in this phase.
- **Tests:** NOT RUN in this planning phase. Prior Phase 6B evidence and its cleanup limitations are recorded above.
- **Files changed:** One report created; 0 source/config/resource edits.

**Recommendation:** Proceed only to Phase 6C.2.5 read-only runtime/source confirmation. Do not begin lifecycle implementation or production cutover until the production API origin, Worker artifact identity and Hyperdrive database target are reconciled.

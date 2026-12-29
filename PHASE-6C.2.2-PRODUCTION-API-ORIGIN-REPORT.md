# MARCHEL STORE — PHASE 6C.2.2
## Production API Origin Identification

**Tanggal pemeriksaan:** 3 Desember 2026 (Asia/Bangkok)  
**Status:** **BLOCKED — frontend production API origin belum teridentifikasi**  
**Cakupan:** Read-only; laporan ini satu-satunya file baru.

## 1. Executive Summary

Repository tidak menetapkan URL API production secara literal. Source frontend memakai `import.meta.env.VITE_API_URL`, dan konfigurasi Vite mewajibkan variabel itu saat production build. Nilai build/deployment tidak tersedia di repository dan tidak dibaca dari process environment.

Konektor Vercel yang tersedia tidak menemukan project atau deployment untuk repository Marchel Store. Cloudflare menunjukkan kandidat endpoint Worker `marchel-store-backend` pada subdomain `workers.dev`, tetapi belum ada bukti frontend production mengirim request ke endpoint itu. Account Cloudflare yang diperiksa tidak mengembalikan zone atau custom Worker domain; tidak ada project Vercel terkait yang bisa diperiksa. Karena itu Worker tersebut **belum dapat ditetapkan sebagai backend yang benar-benar menerima request production**.

Worker masih memiliki binding ke Hyperdrive yang metadata target-nya diklasifikasikan Neon, tetapi script source production belum dipastikan menggunakan binding itu. Metadata Hyperdrive saat ini menyebut database `postgres`; ini berbeda dari database Neon production `neondb` yang menjadi konteks migrasi dan harus diverifikasi sebelum menganggap jalur koneksi tepat. Tidak ada query database yang dijalankan.

**Kesimpulan:** API origin frontend production **NOT VERIFIED**; runtime backend production **UNKNOWN**. Jangan mengubah lifecycle Prisma atau memulai cutover sampai URL API production dan jalur request terbukti.

## 2. Frontend API Configuration

### Temuan source

- `src/services/api.js` membaca `import.meta.env.VITE_API_URL?.trim()`.
- Axios memakai nilai tersebut sebagai `baseURL`, `withCredentials: true`, dan header JSON.
- Bila bukan production atau URL tidak tersedia, fallback source adalah `http://localhost:5000/api`.
- Pada `import.meta.env.PROD`, source saat ini melempar error jika `VITE_API_URL` kosong.
- `vite.config.js` juga menolak production build bila `VITE_API_URL` tidak disetel.
- Service frontend (auth, product, category, order, dashboard, admin) memakai instance Axios bersama ini; tidak ditemukan konfigurasi base URL kedua.
- `.env.example` root tidak ditemukan. `backend/.env.example` hanya mendokumentasikan variabel backend/database placeholder dan tidak mencantumkan `VITE_API_URL`.
- File `vercel.json` hanya memiliki rewrite semua path ke `/index.html`; tidak ada rewrite `/api` ke backend eksternal.

### Perubahan lokal yang memengaruhi bukti

`src/services/api.js` dan `vite.config.js` adalah **modified** pada working tree. Diff lokal menunjukkan `api.js` sebelumnya menggunakan hard-coded `http://localhost:5000/api`; perubahan yang belum committed menggantinya dengan `VITE_API_URL` dan validasi production. Jadi source lokal terkini bukan bukti nilai API production historis atau nilai yang tertanam di deployment saat ini.

### Build artifact lokal

Folder `dist` ada dan JavaScript bundle lokal bertimestamp 4 November 2026. Bundle tersebut memuat `localhost` dan tidak memuat domain backend production yang bisa dikenali. Itu membuktikan isi build lokal tersebut saja. Tidak ada `.vercel/output` atau `.vercel/project.json`, dan tidak ada provenance yang menghubungkan `dist` ke deployment production. Jangan menganggap bundle ini sebagai build live.

**Production API URL:** NOT VERIFIED.  
**URL yang ditemukan dalam bundle lokal:** `localhost` (bukan bukti target production).

## 3. Production API Domain

Cloudflare read-only account metadata memberikan subdomain akun `haikalfatihhermanu`; Worker `marchel-store-backend` memiliki workers.dev subdomain enabled. Dengan format resmi Cloudflare `<worker-name>.<account-subdomain>.workers.dev`, endpoint Worker yang dialokasikan adalah:

`https://marchel-store-backend.haikalfatihhermanu.workers.dev`

Cloudflare menjelaskan format tersebut dan bahwa workers.dev route dibuat untuk Worker yang subdomain-nya enabled. Ini membuktikan endpoint Worker yang dapat dipakai untuk mencapai resource bernama tersebut, **bukan** bahwa `VITE_API_URL` production menunjuk ke sana atau bahwa konten Worker menjalankan API Marchel Store. Cloudflare merekomendasikan custom domain/route untuk Worker production yang business-critical. [Cloudflare workers.dev routing](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/), [Cloudflare routes and domains](https://developers.cloudflare.com/workers/configuration/routing/)

## 4. DNS and Routing Findings

### Cloudflare

- Pemeriksaan API account menghasilkan **0 zone** untuk account yang terhubung pada sesi ini. Karena tidak ada zone yang dikembalikan, daftar Worker routes berbasis zone tidak dapat diperiksa.
- Worker Domains API tidak mengembalikan domain custom yang terkait `marchel-store-backend`.
- workers.dev subdomain akun tersedia dan subdomain Worker `marchel-store-backend` enabled.
- Metadata Worker binding menunjukkan `HYPERDRIVE` ke Hyperdrive production. Daftar binding yang dikembalikan juga mencantumkan nama `FRONTEND_URL`, `NODE_ENV`, dan secret binding `JWT_SECRET`; nilainya tidak dibaca.
- Tidak terlihat service binding dalam daftar binding Worker tersebut.

**Custom DNS/Worker route:** NOT VERIFIED. Hasil nol pada account yang terhubung bukan bukti bahwa domain tidak ada pada account/zone lain.

### Vercel

- Konektor Vercel yang tersedia tidak menemukan project dengan pencarian `marchel`, project yang terkait repository remote lokal, atau deployment pada team Vercel yang terhubung.
- Vercel Git deployment context menunjukkan tidak ada linked Git project pada team yang terhubung.
- Ini membatasi pemeriksaan pada koneksi akun Vercel yang tersedia; tidak membuktikan tidak ada deployment Vercel di team/account lain.
- `vercel.json` lokal hanya menyediakan SPA fallback rewrite dan tidak memetakan API backend.

**Vercel API routing/domain:** NOT VERIFIED. Tidak ada project/deployment terkait yang bisa diperiksa lewat konektor aktif.

## 5. Backend Hosting Identification

| Kandidat | Bukti | Kesimpulan |
|---|---|---|
| Cloudflare Worker `marchel-store-backend` | Worker/deployment ada; active version sebelumnya teridentifikasi 100% traffic, workers.dev enabled, Hyperdrive binding ada. Phase 6C.2.1 mencatat deployment source `dash` dan script content yang diambil berupa handler 234 byte. Source-content association ke version aktif belum terbukti. | Kandidat Worker terkonfigurasi, tetapi bukan backend production terkonfirmasi. |
| Vercel project | `vercel.json` lokal ada sebagai untracked; connector tidak menemukan project/deployment/linked repo pada scope team yang terhubung. | Tidak dapat menyatakan Vercel digunakan atau tidak digunakan. |
| Node/Express server langsung | `backend/package.json` menyediakan `start: node src/server.js`; tidak ada deployment record yang membuktikan server ini menerima traffic production. | Jalur lokal/Node ada, production use NOT VERIFIED. |
| Hosting/runtime lain | Tidak ditemukan deployment evidence yang cukup dalam repository dan konektor yang tersedia. | UNKNOWN. |

Local `backend/wrangler.jsonc`, `backend/src/worker-entry.mjs`, `backend/src/worker-runtime.mjs`, dan `backend/src/worker.js` seluruhnya untracked pada working tree. Konfigurasi lokal menunjuk ke runtime aplikasi, tetapi tidak membuktikan bahwa artifact itu yang di-deploy Cloudflare.

Local scan tidak menemukan file CI/CD workflow deployment (`.github/workflows`, GitLab CI, Cloud Build, Azure Pipelines, atau Bitbucket Pipelines). Package scripts root hanya untuk Vite; backend scripts tidak menyertakan deploy Worker. Ini tidak menyingkirkan deployment manual atau pipeline eksternal.

## 6. Production Runtime Identification

### Yang terbukti pada source lokal (bukan production proof)

- `backend/src/app.js` membuat Express app dan memasang endpoint `/api/...` untuk auth, products, categories, orders dan admin.
- `backend/src/server.js` dapat menjalankan app sebagai Node/Express server.
- `backend/src/worker-entry.mjs` mengimpor `worker-runtime.mjs`.
- `backend/src/worker-runtime.mjs` membuat Express server melalui `httpServerHandler`, menyuntikkan Prisma Client ke app, dan mengambil connection string dari binding `env.HYPERDRIVE`.
- `backend/src/prismaClient.js` membuat `PrismaPg` dan `PrismaClient`.

Semua butir tersebut menjelaskan implementasi workspace, bukan source production yang terverifikasi. Laporan Phase 6C.2.1 mencatat script content Cloudflare yang diambil tidak tampak berisi Express/Prisma/Hyperdrive dan belum terikat ke active version. Karena backend production belum teridentifikasi, penggunaan Express, Prisma, PrismaPg dan Hyperdrive oleh request production masing-masing **NOT VERIFIED**.

## 7. Prisma and Database Connection Findings

### Cloudflare metadata (read-only)

- Worker `marchel-store-backend` memiliki binding `HYPERDRIVE` ke konfigurasi Hyperdrive production yang dikenal.
- Hyperdrive origin host diklasifikasikan Neon, port `5432`, origin connection limit `20`.
- Field database pada metadata origin saat ini bernilai `postgres`; konteks Neon production yang diberikan untuk migrasi adalah `neondb`. Perbedaan ini perlu diselesaikan; metadata bukan query database dan tidak membuktikan database yang benar-benar dipakai request aplikasi.
- Deployment metadata terakhir yang dapat dibaca tetap version aktif yang tercatat di laporan sebelumnya; source runtime belum dicocokkan.

### Status jalur production

| Pertanyaan | Status |
|---|---|
| API runtime production menggunakan Express? | NOT VERIFIED |
| Request production mencapai Worker `marchel-store-backend`? | NOT VERIFIED |
| Runtime production memakai Prisma? | NOT VERIFIED |
| Runtime production memakai PrismaPg? | NOT VERIFIED (hanya source lokal yang menunjukkan itu) |
| Runtime memakai Hyperdrive? | NOT VERIFIED; binding ada, konsumsi source belum dibuktikan |
| Hyperdrive production menunjuk ke provider Neon? | VERIFIED dari metadata origin class |
| Hyperdrive mengarah ke database Neon `neondb`? | NOT VERIFIED; metadata yang diperiksa menyebut `postgres` |
| Database production berhasil di-query? | NOT RUN; tidak ada koneksi/query database |

## 8. Evidence and Confidence Level

| Temuan | Status | Confidence / batas |
|---|---|---|
| Frontend source mengandalkan `VITE_API_URL` untuk production | VERIFIED | Dibuktikan source lokal yang sekarang modified |
| Production URL tidak tersimpan di source/config example lokal yang diperiksa | VERIFIED | Tidak membuktikan nilai build/deployment eksternal |
| Bundle `dist` lokal mengandung host `localhost` | VERIFIED | Bundle bertanggal 4 Nov; tidak terbukti menjadi artifact production |
| Worker memiliki endpoint workers.dev yang dapat dibentuk dari metadata | VERIFIED | Format dikonfirmasi dokumentasi Cloudflare; bukan bukti frontend menggunakannya |
| Frontend production menggunakan Worker tersebut | NOT VERIFIED | Butuh deployed frontend environment/build atau network request live |
| Vercel terhubung ke repository/project ini pada team connector aktif | NOT VERIFIED | Connector tidak menemukan project/deployment; account lain mungkin ada |
| Cloudflare route/custom domain yang mengarah ke Worker | NOT VERIFIED | Account zones list kosong dan tidak ada custom domain yang cocok |
| Worker production menjalankan Express/Prisma | NOT VERIFIED | Source/version association belum ada |
| Hyperdrive production target provider Neon | VERIFIED | Metadata Cloudflare read-only |
| Hyperdrive target database sama dengan `neondb` | NOT VERIFIED | Metadata menunjukkan `postgres`, perlu verifikasi dari Dashboard/API pemilik konfigurasi |

## 9. Remaining Blockers

1. Nilai **production** `VITE_API_URL` atau bukti request dari website production belum tersedia. Ambil nilainya secara aman dari hosting build environment atau browser DevTools pada situs production; jangan mengirim secret di chat.
2. Tidak diketahui domain frontend production yang sedang digunakan maupun platform/team yang meng-host-nya.
3. Tidak ada Vercel project/deployment pada konektor/team yang tersedia. Perlu akses ke akun/team hosting yang benar atau bukti deployment artifact.
4. Cloudflare account yang terhubung tidak mengembalikan zones/routes. Perlu pemeriksaan pada account/zone yang mengelola domain production.
5. Worker `marchel-store-backend` hanya kandidat sampai network request frontend dapat dikorelasikan ke host Worker atau backend lain.
6. Source bundle active Worker belum dapat dipetakan ke repository/runtime.
7. Metadata Hyperdrive database `postgres` tidak cocok dengan target database `neondb` yang diharapkan; jangan mengubah konfigurasi sebelum pemilik target memastikan nilainya.

## 10. Recommended Next Phase

Langkah minimum untuk menutup gap origin:

1. Dari hosting frontend yang benar, periksa **nama target environment** dan nilai hostname/path `VITE_API_URL` secara lokal/terlindungi; cukup dokumentasikan origin, jangan salin token/credential jika ada.
2. Alternatif read-only: buka situs production di browser, gunakan Network panel untuk melihat host request API yang sudah dibuat aplikasi. Jangan jalankan operasi write aplikasi.
3. Verifikasi domain itu melalui DNS/hosting dashboard pada account pemilik domain: rekam CNAME/A/Cloudflare Worker route atau Vercel domain mapping dan target deployment.
4. Jika host mengarah ke Worker `marchel-store-backend`, cocokkan route, active version, serta artifact/source aktif sebelum menyimpulkan lifecycle. Jika mengarah ke Vercel/Node service lain, audit runtime dan Prisma pada layanan tersebut.
5. Verifikasi Hyperdrive database target sebagai `neondb` melalui metadata/console yang tepat sebelum menganggap jalur itu sesuai.

Jangan mulai implementasi lifecycle Prisma atau cutover sampai API origin, runtime source, serta target database pada jalur tersebut terkonfirmasi. Neon tetap production; Supabase tetap target migrasi.

## Appendix A — Working Tree Snapshot

Status diperiksa sebelum investigasi. **0 staged, 57 modified tracked, 95 untracked; total 152 entri.** Seluruhnya dipertahankan. Snapshot lengkap:

```text
 M backend/.env.example
 M backend/package-lock.json
 M backend/package.json
 M backend/prisma.config.ts
 M backend/src/app.js
 M backend/src/middleware/authMiddleware.js
 M backend/src/prisma.js
 M backend/src/routes/adminCategoryRoutes.js
 M backend/src/routes/adminDashboardRoutes.js
 M backend/src/routes/adminOrderRoutes.js
 M backend/src/routes/adminProductRoutes.js
 M backend/src/routes/adminUserRoutes.js
 M backend/src/routes/authRoutes.js
 M backend/src/routes/categoryRoutes.js
 M backend/src/routes/orderRoutes.js
 M backend/src/routes/productRoutes.js
 M backend/src/server.js
 M eslint.config.js
 M index.html
 M public/favicon.svg
 M src/components/bestseller/BestSeller.jsx
 M src/components/category/CategoryCard.jsx
 M src/components/category/CategorySection.jsx
 M src/components/flashsale/FlashSale.jsx
 M src/components/home/Hero.jsx
 M src/components/home/HeroImage.jsx
 M src/components/layout/Footer.jsx
 M src/components/layout/Navbar.jsx
 M src/components/product/ProductCard.jsx
 M src/components/product/ProductSection.jsx
 M src/components/promo/PromoBanner.jsx
 M src/components/review/CustomerReview.jsx
 M src/contexts/ToastContext.jsx
 M src/hooks/useCatalogProducts.js
 M src/index.css
 M src/layouts/AdminLayout.jsx
 M src/layouts/MainLayout.jsx
 M src/pages/Admin/AdminCategories.jsx
 M src/pages/Admin/AdminOrders.jsx
 M src/pages/Admin/AdminProducts.jsx
 M src/pages/Admin/AdminUsers.jsx
 M src/pages/Cart/Cart.jsx
 M src/pages/Checkout/Checkout.jsx
 M src/pages/Home/Home.jsx
 M src/pages/Login/Login.jsx
 M src/pages/OrderHistory/OrderHistory.jsx
 M src/pages/OrderSuccess/OrderSuccess.jsx
 M src/pages/Product/Product.jsx
 M src/pages/ProductDetail/ProductDetail.jsx
 M src/pages/Profile/Profile.jsx
 M src/pages/Register/Register.jsx
 M src/pages/Wishlist/Wishlist.jsx
 M src/routes/AppRoutes.jsx
 M src/services/adminUserService.js
 M src/services/api.js
 M src/services/orderService.js
 M vite.config.js
?? .agents/skills/neon-ai-gateway/SKILL.md
?? .agents/skills/neon-auth/SKILL.md
?? .agents/skills/neon-auth/references/managed-auth.md
?? .agents/skills/neon-auth/references/oauth-server.md
?? .agents/skills/neon-auth/references/self-managed.md
?? .agents/skills/neon-functions/SKILL.md
?? .agents/skills/neon-functions/references/ai-sdk.md
?? .agents/skills/neon-functions/references/function-triggers.md
?? .agents/skills/neon-functions/references/mastra-studio.md
?? .agents/skills/neon-functions/references/mcp.md
?? .agents/skills/neon-functions/references/native-binaries.md
?? .agents/skills/neon-functions/references/production-hardening.md
?? .agents/skills/neon-functions/references/sentry.md
?? .agents/skills/neon-functions/references/sse.md
?? .agents/skills/neon-object-storage/SKILL.md
?? .agents/skills/neon-postgres-branches/SKILL.md
?? .agents/skills/neon-postgres-egress-optimizer/SKILL.md
?? .agents/skills/neon-postgres/SKILL.md
?? .agents/skills/neon-postgres/references/full-text-search.md
?? .agents/skills/neon-postgres/references/hybrid-search.md
?? .agents/skills/neon-postgres/references/lakebase-search-drizzle.md
?? .agents/skills/neon-postgres/references/vector-search.md
?? .agents/skills/neon-realtime/SKILL.md
?? .agents/skills/neon-realtime/references/mutations.md
?? .agents/skills/neon-realtime/references/queries.md
?? .agents/skills/neon-realtime/references/reactivity.md
?? .agents/skills/neon-realtime/references/ssr.md
?? .agents/skills/neon-realtime/references/subscribing.md
?? .agents/skills/neon/SKILL.md
?? .agents/skills/neon/references/auth.md
?? .agents/skills/neon/references/claimable-neon.md
?? .agents/skills/neon/references/function-triggers.md
?? .agents/skills/neon/references/logs-loki.md
?? .agents/skills/neon/references/parse-env.md
?? .agents/skills/neon/references/sdk.md
?? .postman/resources.yaml
?? PHASE-6B-FINAL-EVIDENCE-RECONCILIATION.md
?? PHASE-6C.1-TARGET-ARCHITECTURE-AND-MIGRATION-PLAN.md
?? PHASE-6C.2.1-DEPLOYMENT-PROVENANCE-REPORT.md
?? backend/.wrangler/state/v3/cache/miniflare-CacheObject/metadata.sqlite
?? backend/.wrangler/state/v3/cache/miniflare-CacheObject/metadata.sqlite-shm
?? backend/.wrangler/state/v3/cache/miniflare-CacheObject/metadata.sqlite-wal
?? backend/.wrangler/state/v3/d1/miniflare-D1DatabaseObject/metadata.sqlite
?? backend/.wrangler/state/v3/d1/miniflare-D1DatabaseObject/metadata.sqlite-shm
?? backend/.wrangler/state/v3/d1/miniflare-D1DatabaseObject/metadata.sqlite-wal
?? backend/.wrangler/state/v3/flagship/miniflare-flagship-FlagshipObject/metadata.sqlite
?? backend/.wrangler/state/v3/flagship/miniflare-flagship-FlagshipObject/metadata.sqlite-shm
?? backend/.wrangler/state/v3/flagship/miniflare-flagship-FlagshipObject/metadata.sqlite-wal
?? backend/.wrangler/state/v3/kv/miniflare-KVNamespaceObject/metadata.sqlite
?? backend/.wrangler/state/v3/kv/miniflare-KVNamespaceObject/metadata.sqlite-shm
?? backend/.wrangler/state/v3/kv/miniflare-KVNamespaceObject/metadata.sqlite-wal
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/a590acd76969f996ec6e4b599c3c09f58c283a76f2d61392b5d3046caf557602.sqlite
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/a590acd76969f996ec6e4b599c3c09f58c283a76f2d61392b5d3046caf557602.sqlite-shm
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/a590acd76969f996ec6e4b599c3c09f58c283a76f2d61392b5d3046caf557602.sqlite-wal
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/metadata.sqlite
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/metadata.sqlite-shm
?? backend/.wrangler/state/v3/observability/miniflare-wobs-trace-store/metadata.sqlite-wal
?? backend/.wrangler/state/v3/r2/miniflare-R2BucketObject/metadata.sqlite
?? backend/.wrangler/state/v3/r2/miniflare-R2BucketObject/metadata.sqlite-shm
?? backend/.wrangler/state/v3/r2/miniflare-R2BucketObject/metadata.sqlite-wal
?? backend/phase6b/worker-per-request.mjs
?? backend/phase6b/worker.mjs
?? backend/prisma-test-target.cjs
?? backend/prisma.production.config.ts
?? backend/prisma.test.config.ts
?? backend/scripts/migrate-local-to-neon.js
?? backend/src/prismaClient.js
?? backend/src/routes/adminBankAccountRoutes.js
?? backend/src/worker-entry.mjs
?? backend/src/worker-runtime.mjs
?? backend/src/worker.js
?? backend/test/adminBankAccountRoutes.test.js
?? backend/test/adminUserRoutes.integration.test.js
?? backend/test/adminUserRoutes.test.js
?? backend/test/helpers/fixtureFactory.js
?? backend/test/helpers/fixtureLifecycle.js
?? backend/test/helpers/testDatabase.js
?? backend/test/helpers/testDatabase.test.js
?? backend/test/orderBankTransfer.test.js
?? backend/wrangler.jsonc
?? backend/wrangler.phase6b-per-request.jsonc
?? backend/wrangler.phase6b.jsonc
?? postman/globals/workspace.globals.yaml
?? skills-lock.json
?? src/components/auth/AuthEditorialPanel.jsx
?? src/components/brand/BrandLogo.jsx
?? src/components/ui/primitives.jsx
?? src/contexts/toastContext.js
?? src/contexts/useToast.js
?? src/hooks/useRouteTransition.js
?? src/hooks/useScrollReveal.js
?? src/pages/Admin/AdminBankAccounts.jsx
?? src/pages/Information/InformationPage.jsx
?? src/services/adminBankAccountService.js
?? vercel.json
```

## Final Safety Summary

- No source/configuration changes made by this phase.
- No Worker, Hyperdrive, DNS, domain, database, or deployment changed.
- No secrets or environment values read.
- No production database query performed.
- No commit or push.
- Neon remains production; Supabase remains migration target.

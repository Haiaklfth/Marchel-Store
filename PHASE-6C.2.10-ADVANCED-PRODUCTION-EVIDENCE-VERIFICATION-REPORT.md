# MARCHEL STORE — PHASE 6C.2.10
## Advanced Production Evidence Acquisition & Verification Report

**Tanggal pemeriksaan:** 3 Desember 2026 (Asia/Bangkok)  
**Keputusan:** **BLOCKED — ADDITIONAL EVIDENCE REQUIRED**  
**Cakupan:** Inspeksi repository/Git, metadata Cloudflare Pages/Workers/Hyperdrive, metadata Neon, analisis source lokal, dan evaluasi HTTP test. Tidak ada implementasi atau database write.

## 1. Executive Summary

Bukti baru memastikan deployment Worker aktif adalah version 20ba46a8-872f-487c-8995-26fa4c63030c dengan 100% traffic. Metadata version-specific mengikat binding HYPERDRIVE ke konfigurasi production ID 44ce2f5f514a4536bc892bf1c7a9030d dan FRONTEND_URL ke https://marchel-store.pages.dev. Metadata Pages saat ini menunjukkan project marchel-store, branch main, domain marchel-store.pages.dev, tetapi tidak memiliki environment entry production, termasuk VITE_API_URL.

Bukti ini membuktikan konfigurasi control plane yang dimaksud, tetapi tidak membuktikan source version aktif menjalankan API Marchel Store atau menggunakan binding tersebut di kode. Version metadata menyediakan script ETag, tetapi endpoint konten script tersedia berdasarkan nama script, bukan version ID; source aktif tidak dapat dicocokkan. Source/artifact active Worker tetap NOT VERIFIED.

Metadata Hyperdrive production menunjukkan database postgres pada host Neon yang dikenal, sedangkan metadata branch Neon production menyebut database neondb. Hyperdrive test terbukti resource terpisah yang menunjuk Supabase Direct dan metadata caching-nya disabled. Perbedaan database production belum terselesaikan.

HTTP tidak diuji ulang: source aktif dan route belum cukup terverifikasi untuk memastikan endpoint kandidat benar-benar statis dan aman di production. Percobaan fase sebelumnya tidak memperoleh status HTTP. API origin, live CORS response, authentication behavior, dan nilai final VITE_API_URL belum terverifikasi. Neon tetap database production; Supabase tetap target migrasi. Tidak ada cutover.

## 2. Scope & Methodology

### Pemeriksaan read-only

- Git branch, HEAD, working tree, cached origin/main, commit metadata.
- Frontend API client, service calls, Vite config.
- Express app/routes, auth middleware, cookie generation.
- Worker entry/runtime, Prisma client factory, Wrangler config.
- Cloudflare Pages project config dan nama environment variable. Hanya VITE_API_URL diperiksa untuk value.
- Cloudflare Worker active deployment, version metadata/bindings, current settings, workers.dev subdomain, custom domains, zone route list.
- Hyperdrive production dan test metadata; tidak membaca credential.
- Neon production branch dan database list melalui metadata konektor.

### Tidak dilakukan

Tidak ada HTTP request pada fase ini karena source aktif dan route tidak cukup diketahui untuk menjamin request read-only. Tidak ada login, cookie/token, SQL production, migration, deployment, configuration change, atau pembacaan secret.

## 3. Git Baseline

| Item | Hasil | Status |
|---|---|---|
| Branch | main | VERIFIED |
| HEAD | 3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0 | VERIFIED |
| Cached origin/main | Sama dengan HEAD | VERIFIED untuk cached ref, bukan live fetch |
| Diff HEAD terhadap cached origin/main | Tidak ada | VERIFIED |
| Staged | 0 | VERIFIED |
| Modified tracked | 0 | VERIFIED |
| Untracked sebelum fase | 15 | VERIFIED |

Commit terbaru: feat add new visual frontend. Tidak dilakukan fetch, commit, push, reset, clean, stash, atau checkout.

File relevan yang ditemukan: backend/wrangler.jsonc, backend/src/worker-entry.mjs, backend/src/worker-runtime.mjs, backend/src/app.js, backend/src/prismaClient.js, backend/prisma/schema.prisma, backend/src/routes/*, backend/src/middleware/authMiddleware.js, src/services/api.js, src/services/*Service.js, dan vite.config.js.

## 4. Production API Worker Identification

### Bukti Cloudflare deployment/version

- Worker: marchel-store-backend.
- Active deployment ID: d5b18b3e-18ee-4ac0-bceb-3cf240306c56.
- Active version: 20ba46a8-872f-487c-8995-26fa4c63030c.
- Version number: 3.
- Version created: 3 November 2026 10:19:41.732249 UTC.
- Deployment created: 3 November 2026 10:19:43.048144 UTC.
- Source tercatat dash; traffic allocation 100%.
- Version handler metadata: fetch.
- Account workers.dev subdomain: haikalfatihhermanu; active. Worker subdomain enabled, previews disabled.
- Custom domain Worker: tidak ada hasil pada daftar untuk service ini.
- Account zones tersedia melalui koneksi Cloudflare ini: 0; route zone tidak dapat ditemukan dalam scope akun tersebut.

Kandidat hostname yang diturunkan dari metadata adalah https://marchel-store-backend.haikalfatihhermanu.workers.dev. Ini hanya hostname kandidat yang dialokasikan; belum terbukti sebagai API origin frontend.

### Hubungan Pages dengan Worker

Binding metadata version aktif mengandung FRONTEND_URL dengan value https://marchel-store.pages.dev. Version yang sama mengikat HYPERDRIVE ke production Hyperdrive ID 44ce2f5f514a4536bc892bf1c7a9030d.

Ini membuktikan nilai konfigurasi yang melekat pada version, bukan bahwa code mengimplementasikan CORS, frontend memanggil Worker tersebut, atau Worker memiliki route API Marchel Store. Metadata Pages production saat ini tidak memiliki VITE_API_URL. Maka hubungan Pages → Worker belum dibuktikan.

**Worker sebagai API yang dimaksud:** PARTIALLY VERIFIED.  
**API origin yang dipakai frontend production:** NOT VERIFIED.

## 5. Active Worker Source Verification

Version-specific Cloudflare GET metadata mengembalikan version ID/number, script ETag e35d761770b26cd0c3d2198093a565fc18ac0d6571f751c1ee7d9bfa125931a3, handler fetch, dan binding names/types termasuk FRONTEND_URL, HYPERDRIVE, JWT_SECRET, NODE_ENV. Binding version menunjukkan ID Hyperdrive dan FRONTEND_URL seperti di atas. Metadata tidak menyertakan source module atau route definitions.

Endpoint Cloudflare Get Worker Script Content mengambil content berdasarkan script_name, tanpa parameter version ID. Pemanggilan pada sesi ini mengembalikan representasi 819 karakter; pemindaian indikator umum tidak menemukan teks yang dikenali sebagai Express, Prisma, Hyperdrive, route health, CORS, atau JWT. SHA-256 representasi hasil endpoint adalah d368fc953612cca13ecc596818e3082dde67f91f35a66f2f9c59b8247a6ff831. Hash ini tidak diklaim sebanding langsung dengan ETag Cloudflare. Karena endpoint tidak version-scoped, konten ini tidak membuktikan source version 20ba...; audit sebelumnya melaporkan representasi sekitar 234 byte, sehingga ukuran lintas sesi juga tidak dapat dianggap sebagai bukti identitas.

Dokumentasi Cloudflare menyatakan version merekam state Worker pada suatu titik dan deployment menentukan version yang melayani traffic. API versi dan endpoint content merupakan operasi berbeda. Dalam akses yang tersedia, tidak ada bundle content yang dapat diikat secara langsung ke active version. Sumber: [Cloudflare versions and deployments](https://developers.cloudflare.com/workers/versions-and-deployments/), [Get Worker Script Content API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/content/methods/get/), [Get Worker Script Version API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/versions/methods/get/).

### Perbandingan source repository dan production

| Komponen | Repository lokal | Production version/metadata | Status |
|---|---|---|---|
| Entry point | Wrangler main adalah backend/src/worker-entry.mjs; import worker-runtime.mjs | Metadata version hanya menyebut handler fetch | NOT VERIFIED |
| Express handler | Local runtime membuat server dan memakai httpServerHandler Cloudflare | Source/artifact tidak tersedia | NOT VERIFIED |
| API routes | app.js memasang route auth/product/category/order/admin di bawah /api | Tidak ada route map active artifact | NOT VERIFIED |
| Prisma initialization | Local runtime membuat PrismaPg melalui factory | HYPERDRIVE binding ada, tetapi penggunaan kode tak terbukti | PARTIALLY VERIFIED |
| Hyperdrive binding | Wrangler lokal memuat production ID | Version-specific binding menyebut production ID yang sama | VERIFIED pada level binding metadata |
| CORS | Source lokal memakai frontendUrl dan credentials true | FRONTEND_URL cocok dengan Pages; kode/header aktif belum terbukti | PARTIALLY VERIFIED |
| Authentication | Source lokal memakai JWT cookie dan middleware | JWT_SECRET binding ada; handler auth tak terbukti | PARTIALLY VERIFIED |

**PRODUCTION SOURCE MATCH: NOT VERIFIED.**

## 6. CORS & Authentication Audit

### Source lokal

- backend/src/app.js memakai cors dengan origin tunggal dari frontendUrl serta credentials true.
- Pada NODE_ENV production, source mewajibkan FRONTEND_URL.
- Version binding live menetapkan FRONTEND_URL=https://marchel-store.pages.dev.
- Axios frontend mengatur withCredentials=true.
- Auth middleware membaca cookie marchel_access_token dan memverifikasi JWT; jalur Bearer token tidak ditemukan pada middleware yang diperiksa.
- Auth route lokal menerbitkan cookie HttpOnly, Path=/, SameSite=Lax, Max-Age, dan Secure ketika production. Cookie tidak menetapkan Domain.
- Login/register menggunakan POST dan tidak diuji. GET /auth/me memerlukan cookie/JWT dan tidak diuji.
- Active version mengandung binding bernama JWT_SECRET; value tidak diambil.

### Status live

Value FRONTEND_URL sesuai Pages pada metadata version. Namun source aktif tidak diketahui dan tidak ada HTTP response, maka ini NOT VERIFIED live:

- Access-Control-Allow-Origin.
- Access-Control-Allow-Credentials.
- OPTIONS preflight.
- Apakah code menggunakan FRONTEND_URL.
- Cookie attributes yang dikirim oleh login live.
- Apakah auth live memakai cookie JWT atau mekanisme lain.

Jika hostname workers.dev dipakai frontend marchel-store.pages.dev, keduanya berbeda site. Konfigurasi cookie lokal SameSite=Lax berisiko menghalangi cookie pada XHR/fetch lintas-site, walaupun CORS credentials diaktifkan. Ini inferensi dari source lokal dan hostname, bukan hasil browser test production. MDN menjelaskan kredensial perlu disertakan untuk Set-Cookie pada Fetch/XHR ber-CORS dan SameSite tetap mengatur pengiriman cookie: [MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie), [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).

## 7. Hyperdrive & Database Identity Verification

### Hyperdrive production

| Field | Metadata |
|---|---|
| ID | 44ce2f5f514a4536bc892bf1c7a9030d |
| Name | marchel-store-hyperdrive |
| Active Worker binding | HYPERDRIVE → ID yang sama |
| Origin host | Cocok dengan endpoint Neon production yang diketahui |
| Port | 5432 |
| Database | postgres |
| Origin connection limit | 20 |
| Caching | disabled=false; metadata tidak menandai caching sebagai disabled |
| Terakhir diubah | 2 Desember 2026 |

### Neon production metadata

- Project broad-firefly-28654066.
- Branch br-twilight-scene-azcc5h27 bernama production, state ready, PostgreSQL major 18.
- Daftar database branch tersebut menunjukkan neondb, owner neondb_owner.

### Hyperdrive test

- ID 1523186efbfc4628ad403fe9b58695a3.
- Name marchel-store-phase6b-supabase-direct-test.
- Host metadata milik Supabase project, port 5432, database postgres.
- Connection limit 20.
- Caching disabled=true.
- ID test berbeda dari ID production; konfigurasi terpisah terverifikasi.

### Kesimpulan

1. Production Hyperdrive menunjuk host metadata Neon yang diketahui: VERIFIED pada tingkat host metadata.
2. Active Worker version mengikat HYPERDRIVE ke production ID: VERIFIED pada tingkat binding.
3. Hyperdrive mencatat database postgres, sedangkan Neon API mencatat neondb: CONFLICTING EVIDENCE.
4. Apakah beda metadata saja atau target koneksi berbeda: NOT VERIFIED. Tidak dilakukan query actual connection.
5. Hyperdrive test terpisah dengan target metadata Supabase: VERIFIED pada tingkat konfigurasi.

Penutupan gap memerlukan bukti konfigurasi provider authoritative atau approval terpisah untuk pemeriksaan identity read-only melalui jalur production Hyperdrive yang hanya mengembalikan current_database/current_user/version. Jangan mencetak connection string.

## 8. VITE_API_URL Determination

Metadata Pages fresh:

- Project marchel-store, production branch main, domain marchel-store.pages.dev.
- Build command npm run build; root directory repository root; output dist.
- Production environment variable names kosong.
- VITE_API_URL tidak dikonfigurasi.

Ini konsisten dengan Phase 6C.2.8 yang mencatat production build gagal karena variable tersebut tidak tersedia.

| Item | Temuan | Status |
|---|---|---|
| Frontend API client | Axios membaca import.meta.env.VITE_API_URL, withCredentials true | VERIFIED pada source lokal |
| Format yang diperlukan | https://<API-origin-terverifikasi>/api karena suffix service bersifat relatif | VERIFIED untuk kontrak source lokal |
| Production API origin | Hubungan route/domain/source/HTTP belum tertutup | NOT VERIFIED |
| Pages production value | VITE_API_URL tidak ada dalam metadata variable production | VERIFIED |
| Nilai final VITE_API_URL | Tidak dapat dipilih aman | BLOCKED |

### Pemetaan service frontend ke route lokal

- Auth: /auth/register, /auth/login, /auth/logout → /api/auth/*; GET /auth/me → /api/auth/me.
- Product: /products dan /products/:id → /api/products dan /api/products/:id.
- Category: /categories → /api/categories.
- Orders: /orders dan /orders/:id → /api/orders dan /api/orders/:id.
- Dashboard admin: /admin/dashboard/stats → /api/admin/dashboard/stats.
- Admin orders: /admin/orders dan /admin/orders/:id/status → /api/admin/orders dan /api/admin/orders/:id/status.
- Admin users: /admin/users, /admin/users/:id/role, /admin/users/:id → route /api/admin/users terkait.
- Admin product/category/bank accounts memakai prefix route /api/admin/* yang cocok.

Pemetaan ini hanya membuktikan kontrak antar-source lokal, bukan endpoint production.

## 9. Safe HTTP Verification

**Status: NOT RUN.**

Phase 6C.2.9 sebelumnya mencoba GET ke candidate /api/health tetapi tidak memperoleh status HTTP. Percobaan tidak diulang. Source lokal membuat /api/health statis, namun route tersebut belum terbukti ada pada source aktif. Agar tidak menebak atau memanggil path dengan behavior tak diketahui, tidak ada request pada fase ini.

Tidak ada HTTP response, response time, CORS header, cookie, atau identitas aplikasi live yang diamati.

## 10. Evidence Matrix

| Area | Evidence | Status | Confidence | Remaining Gap |
|---|---|---|---|---|
| Git baseline | main; HEAD sama dengan cached origin/main; 0 staged/0 modified/15 untracked saat awal | VERIFIED | Tinggi untuk local state | Cached ref bukan live fetch |
| Pages project | Metadata project/branch/domain/build config | VERIFIED | Tinggi | Asset bytes production tidak diperiksa ulang |
| Pages VITE_API_URL | Env production kosong | VERIFIED | Tinggi | Tidak ada untuk control-plane state terkini |
| Active Worker deployment | Deployment/version ID dan 100% traffic | VERIFIED | Tinggi untuk metadata | Tidak membuktikan API behavior |
| Candidate workers.dev | Account subdomain dan Worker subdomain aktif | PARTIALLY VERIFIED | Sedang | Route/API response belum dibuktikan |
| Active Worker source | ETag/version metadata ada; no version-bound source bundle | NOT VERIFIED | Tinggi | Artifact/source terikat active version dan commit |
| FRONTEND_URL | Version binding cocok domain Pages | VERIFIED sebagai metadata version | Tinggi | Pemakaian kode dan response CORS belum terbukti |
| Live CORS | Source lokal mengatur origin/credentials; live header tidak diamati | NOT VERIFIED | Tinggi | Source aktif, header, preflight |
| Authentication | Source lokal JWT cookie; binding secret name ada | PARTIALLY VERIFIED | Sedang | Source aktif dan browser behavior |
| Hyperdrive binding | Active version binding ID sama dengan production Hyperdrive | VERIFIED sebagai metadata | Tinggi | Penggunaan binding dari code |
| Hyperdrive database | Metadata postgres berlawanan dengan Neon list neondb | CONFLICTING EVIDENCE | Tinggi | Runtime identity atau authoritative explanation |
| Neon database list | Branch production metadata berisi neondb | VERIFIED | Tinggi | Tidak membuktikan Hyperdrive connection |
| Hyperdrive test isolation | ID berbeda dan metadata target Supabase | VERIFIED | Tinggi | Runtime test tidak dilakukan pada fase ini |
| HTTP health | Tidak diulang karena route aktif belum aman dibuktikan | NOT VERIFIED | Tinggi | Response dari owner network sesudah route/source confirmed |

## 11. Unresolved Risks

- Worker yang bukan backend API dapat dianggap API hanya dari nama dan binding.
- VITE_API_URL yang diarahkan ke kandidat workers.dev dapat menunjuk Worker/path yang keliru.
- Cookie auth mungkin gagal lintas-site dengan SameSite=Lax.
- FRONTEND_URL yang benar tidak membuktikan code aktif menghasilkan CORS headers.
- Hyperdrive database postgres dapat berbeda dari database yang dimaksud neondb.
- Metadata production Hyperdrive menunjukkan caching.disabled=false; caching tidak tercatat disabled. Dampak behavior cache/read-after-write perlu diklarifikasi sebelum mengandalkan konsistensi.
- Pages tidak memiliki VITE_API_URL dan build production terdahulu gagal; nilai tebakan dapat menghasilkan frontend yang tetap rusak.
- Tidak ada browser-level auth, product API, atau credentialed CORS test.

## 12. Recommended Configuration Plan

### Fakta terverifikasi

- Pages production project/domain/branch/build settings tercatat.
- Pages production variable VITE_API_URL tidak ada.
- Worker version aktif mengikat FRONTEND_URL ke Pages domain dan HYPERDRIVE ke production ID.
- Hyperdrive test merupakan resource terpisah dari production.

### Rekomendasi — tidak diterapkan

1. Jangan isi VITE_API_URL dulu.
2. Dapatkan source/artifact yang terikat ke active version 20ba... bersama commit/build ID/hash.
3. Verifikasi route/domain Worker yang aktif.
4. Selesaikan perbedaan database postgres vs neondb melalui metadata authoritative atau pemeriksaan read-only yang disetujui.
5. Setelah gap ditutup, uji health GET, CORS preflight, dan cookie dari browser pada lingkungan yang disetujui. Untuk auth, gunakan test account non-production; jangan kirim credential dalam investigasi ini.
6. Siapkan Pages Production value berupa HTTPS API origin terverifikasi + /api, lalu minta persetujuan terpisah sebelum mengubah Pages atau deploy.
7. Verifikasi build/deployment sukses dan behavior login/session sebelum menyatakan integrasi frontend lengkap.

## 13. Rollback Considerations

Tidak ada rollback karena tidak ada perubahan konfigurasi. Pada perubahan berikutnya yang disetujui, catat deployment canonical dan setting Pages sebelumnya. Jika build atau smoke test gagal, hentikan promosi dan pulihkan setting/deployment lama dengan prosedur yang disetujui. Jangan mengalihkan frontend ke backend lain sebelum source dan target database terbukti. Jika write terjadi setelah cutover mendatang, routing kembali ke Neon saja tidak merekonsiliasi data baru; hentikan write dan rekonsiliasi terlebih dahulu.

## 14. Final Decision

# BLOCKED — ADDITIONAL EVIDENCE REQUIRED

Bukti kritis masih belum lengkap atau bertentangan:

- Source/artifact Worker production tidak terikat ke active version.
- Pages production tidak memiliki VITE_API_URL dan hubungan Pages-to-Worker belum dibuktikan.
- Live CORS/auth behavior belum teruji.
- Hyperdrive database postgres versus Neon neondb masih conflicting.
- Tidak ada HTTP response; pengujian tidak diulang karena behavior route production belum dibuktikan aman.

## 15. Next Phase Recommendation

Jangan mulai Phase 6C.3. Langkah bukti berikutnya: dapatkan active Worker source/artifact yang terikat ke version 20ba46a8-872f-487c-8995-26fa4c63030c beserta provenance commit/build; kemudian tutup identitas database Hyperdrive melalui metadata authoritative atau pemeriksaan read-only yang disetujui. Setelah itu baru verifikasi API route dan browser CORS/cookie behavior sebelum menyusun nilai Pages yang konkret.

Neon tetap production. Supabase tetap target migrasi. Tidak ada cutover atau implementasi.

## Sources

- Repository lokal: src/services/api.js, src/services/*Service.js, backend/src/app.js, backend/src/routes/*, backend/src/middleware/authMiddleware.js, backend/src/worker-runtime.mjs.
- Cloudflare read-only metadata queried 3 December 2026: Pages project, Worker deployment/version/settings/subdomain/domains/routes, and both Hyperdrive configurations.
- Neon read-only metadata queried 3 December 2026: production branch and database list.
- [Cloudflare Workers versions and deployments](https://developers.cloudflare.com/workers/versions-and-deployments/).
- [Cloudflare Get Worker Script Content API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/content/methods/get/).
- [Cloudflare Get Worker Script Version API](https://developers.cloudflare.com/api/resources/workers/subresources/scripts/subresources/versions/methods/get/).
- [MDN Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).
- [MDN CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS).

# MARCHEL STORE — PHASE 6C.2.3
## Production Configuration & Database Target Verification

**Tanggal:** 3 Desember 2026 (Asia/Bangkok)  
**Status:** **BLOCKED — dua blocker belum tertutup**  
**Scope:** Pemeriksaan konfigurasi/source dan metadata deployment read-only. Tidak ada database query.

## 1. Executive Summary

### Blocker A — frontend production API origin

Source frontend memakai `VITE_API_URL` untuk production, tetapi nilai dari environment build/deployment tidak tersedia di repository maupun konektor hosting yang terhubung. Build artifact lokal bertimestamp 4 November 2026 memuat host `localhost`; artifact itu tidak terhubung ke deployment production dan bukan bukti nilai production. Konektor Vercel yang tersedia sebelumnya tidak menemukan project/deployment terkait. Maka **nilai production `VITE_API_URL` dan API domain yang dipakai browser: NOT VERIFIED**.

### Blocker B — target database Hyperdrive

Metadata Hyperdrive production mengonfirmasi host sama persis dengan endpoint Neon production yang diketahui, port `5432`, dan konfigurasi terikat ke binding `HYPERDRIVE` Worker. Tetapi metadata mencatat database **`postgres`**, sementara database Neon production yang diharapkan adalah **`neondb`**. Jadi host/endpoint Neon cocok, tetapi database target **tidak cocok** berdasarkan metadata saat ini.

Worker active source belum terbukti menggunakan binding ini. Karena itu kesimpulan yang aman: Hyperdrive production dikonfigurasi ke endpoint Neon yang benar namun menunjuk database bernama `postgres`; belum terbukti bahwa aplikasi production menggunakan konfigurasi tersebut atau bahwa database itu berisi schema aplikasi.

**Tidak ada perubahan source, Worker, Hyperdrive, DNS, database, deployment atau routing. Neon tetap production; Supabase tetap target migrasi.**

## 2. VITE_API_URL Findings

| Pemeriksaan | Temuan | Status |
|---|---|---|
| Frontend Axios config | `src/services/api.js` membaca `import.meta.env.VITE_API_URL?.trim()` dan memasangnya sebagai Axios `baseURL`; production melempar error jika nilainya kosong. | VERIFIED pada source lokal |
| Vite build config | `vite.config.js` menolak mode production bila `VITE_API_URL` tidak disetel. Vite mengganti nilai `import.meta.env` saat build; nilai runtime tidak dapat diambil dari source saja. | VERIFIED pada source lokal |
| Root `.env.example` | Tidak ditemukan. | VERIFIED |
| `backend/.env.example` | Tidak mencantumkan variabel frontend `VITE_API_URL`; file tidak digunakan sebagai bukti production build. | VERIFIED |
| Local `dist` artifact | Bundle `dist/assets/index-6Fq3Qy72.js`, timestamp 2026-11-04 17:08 lokal, mengandung `localhost`. Tidak ada provenance deployment yang menghubungkannya dengan frontend production. | VERIFIED lokal; bukan bukti production |
| URL production dari file project | Tidak ada nilai yang dapat dibuktikan. File `src/services/api.js` dan `vite.config.js` juga modified pada working tree. | NOT VERIFIED |

Diff lokal menunjukkan source tracked sebelumnya memakai `http://localhost:5000/api`; source workspace sekarang memakai `VITE_API_URL` dengan fallback localhost untuk non-production. Perubahan working tree tidak membuktikan nilai yang digunakan build production.

## 3. Frontend Deployment Evidence

- Repository lokal tidak memiliki `.vercel/project.json` atau `.vercel/output`.
- `vercel.json` yang ada sebagai untracked file hanya mengarahkan semua path ke `/index.html`; tidak ada proxy route `/api` ke backend.
- Konektor Vercel yang tersedia pada pemeriksaan Phase 6C.2.2 tidak menemukan project Marchel Store, project terkait repository, deployment, atau linked Git project pada team yang terhubung.
- Tidak ditemukan workflow deployment lokal di `.github/workflows` atau konfigurasi CI umum yang diperiksa. Root scripts hanya Vite dev/build/lint/preview; scripts backend tidak memiliki perintah deploy Worker.
- Cloudflare deployment metadata yang diketahui adalah deployment **backend Worker**, bukan bukti deployment frontend atau nilai `VITE_API_URL`.
- Tidak ada URL situs frontend production yang teridentifikasi untuk pemeriksaan browser/asset live.

**Hosting frontend production:** UNKNOWN.  
**Build logs dan env production:** NOT VERIFIED.  
**Konektor Vercel:** tidak menemukan resource terkait dalam scope yang terhubung; ini tidak membuktikan project tidak ada di akun/team lain.

## 4. API Domain Findings

Phase 6C.2.2 menemukan bahwa Worker `marchel-store-backend` mempunyai subdomain workers.dev enabled. Endpoint Worker yang dialokasikan adalah `https://marchel-store-backend.haikalfatihhermanu.workers.dev`, berdasarkan format Cloudflare `<worker-name>.<account-subdomain>.workers.dev`. Dokumentasi Cloudflare menyatakan route workers.dev tersedia bagi Worker yang subdomain-nya enabled. [Cloudflare workers.dev routing](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)

Itu membuktikan endpoint Worker yang dialokasikan, **bukan** bahwa `VITE_API_URL` frontend production menunjuk ke sana. Tidak ada nilai deployment frontend atau traffic trace yang menghubungkan browser ke endpoint tersebut. API domain production yang benar tetap **NOT VERIFIED**.

## 5. Hyperdrive Configuration

Pemeriksaan Cloudflare API GET pada konfigurasi production memberikan hasil berikut:

| Field | Observed | Status |
|---|---|---|
| Hyperdrive ID | `44ce2f5f514a4536bc892bf1c7a9030d` | VERIFIED |
| Configuration name | `marchel-store-hyperdrive` | VERIFIED |
| Worker binding | `HYPERDRIVE`; ID binding sama dengan Hyperdrive production tersebut | VERIFIED pada metadata binding |
| Origin host | Host disimpan secara internal dan tidak dicetak; exact compare terhadap endpoint Neon production yang diketahui menghasilkan match | VERIFIED dengan perbandingan tersembunyi |
| Origin provider class | Neon | VERIFIED |
| Origin port | `5432` | VERIFIED |
| Origin database | `postgres` | VERIFIED; berbeda dari `neondb` yang diharapkan |
| Origin connection limit | `20` | VERIFIED |
| Caching metadata | `caching.disabled = false` | VERIFIED sebagai konfigurasi field; tidak ditafsirkan sebagai bukti query tertentu di-cache |
| Credential/username | Tidak dibaca atau ditampilkan | NOT APPLICABLE untuk laporan |

Tidak ada password, username, connection string atau hostname yang ditampilkan. Tidak ada perubahan Hyperdrive.

## 6. Neon Database Target Comparison

| Attribute | Expected | Observed in Hyperdrive metadata | Status |
|---|---|---|---|
| Provider | Neon | Neon | VERIFIED |
| Project/branch endpoint | Endpoint yang telah diketahui untuk Neon production | Host Hyperdrive exact-match terhadap endpoint tersebut | VERIFIED untuk endpoint equality; metadata tidak membawa project ID/branch ID tersendiri |
| Port | `5432` | `5432` | VERIFIED |
| Database | `neondb` | `postgres` | **MISMATCH — VERIFIED dari metadata** |
| Worker binding linkage | Production Worker memakai konfigurasi Hyperdrive production yang dimaksud | Binding `HYPERDRIVE` mengarah ke ID yang diperiksa | VERIFIED pada metadata |
| Source menggunakan binding | Harus ada source aktif yang mengakses `env.HYPERDRIVE` | Active source/version belum dikaitkan secara pasti dengan source lokal dan script yang terlihat sebelumnya sangat pendek | NOT VERIFIED |
| Database app/schema | Schema aplikasi di `neondb` | Tidak ada query yang dilakukan; metadata saja | NOT VERIFIED |

Kesimpulan target: endpoint host cocok dengan Neon production yang diketahui, namun database field Hyperdrive saat ini tidak sama dengan `neondb`. Kesamaan nama project/Worker tidak menghapus mismatch database ini. Tidak dapat dipastikan dari metadata saja apakah `postgres` disengaja, apakah terdapat database aplikasi berbeda di endpoint tersebut, atau apakah binding benar-benar digunakan oleh source aktif.

## 7. Consistency Matrix

| Component | Expected | Observed | Evidence | Status |
|---|---|---|---|---|
| Frontend API setting | Production `VITE_API_URL` menunjuk API backend yang benar | Source mengharuskan env tersebut; deployment value tidak ditemukan | `src/services/api.js`, `vite.config.js`; tidak ada build env/deployment record | NOT VERIFIED |
| Frontend deployment | Domain/build production dapat diidentifikasi | Tidak ada Vercel project/deployment pada connector scope; tidak ditemukan CI workflow lokal | Vercel connector dan repository scan terdahulu | UNKNOWN |
| API domain | Browser memanggil backend production | Ada endpoint workers.dev untuk Worker, tetapi tidak ada bukti frontend menunjuk ke sana | Cloudflare worker subdomain metadata dan format resmi | NOT VERIFIED |
| API backend | Worker/Node runtime yang menerima request production diketahui | Worker bernama `marchel-store-backend` ada, tetapi source/version mapping dan traffic linkage belum dibuktikan | Cloudflare metadata + Phase 6C.2.1 | UNKNOWN |
| Worker → Hyperdrive | Source aktif mengonsumsi binding `HYPERDRIVE` | Binding ada dan mengarah ke ID production | Worker settings API; source aktif belum terbukti menggunakan binding | PARTIALLY VERIFIED |
| Hyperdrive → Neon endpoint | Endpoint host production sama | Exact host match; origin class Neon | Hyperdrive metadata dibanding endpoint yang telah diketahui | VERIFIED |
| Hyperdrive → database | Target `neondb` | Metadata menyebut `postgres` | Hyperdrive GET metadata; tanpa database query | **MISMATCH** |
| Supabase target/cutover | Supabase target migrasi, belum production | Tidak diperiksa/diubah dalam fase ini; baseline menyatakan target migrasi | Scope dan baseline pengguna | NOT APPLICABLE untuk verifikasi runtime saat ini |

Hubungan end-to-end `frontend → API → Worker/runtime → Hyperdrive → database` **belum terbukti**. Dua disconnect eksplisit tersisa: production `VITE_API_URL` tidak diketahui dan field database Hyperdrive berbeda dari database Neon yang diharapkan.

## 8. Remaining Blockers

1. **Production `VITE_API_URL` belum diperoleh** dari hosting/build configuration atau bukti request production.
2. **Hyperdrive database field `postgres` vs expected `neondb`** belum dijelaskan. Tidak boleh diubah tanpa verifikasi target yang dimaksud.
3. **Worker active source dan penggunaan binding belum terverifikasi**, sehingga Worker belum dapat dinyatakan sebagai backend API yang dipakai frontend.
4. Hosting frontend/domain production tidak tersedia melalui konektor/repository dalam sesi ini.
5. Tidak ada query database yang dilakukan; schema atau data di database bernama `postgres` tidak diketahui.

## 9. Recommended Next Phase

Lakukan pemeriksaan manual read-only pada dua sumber yang berwenang:

1. Pada hosting yang membangun frontend production, identifikasi project/deployment yang melayani domain storefront dan lihat target environment `VITE_API_URL`. Catat hanya scheme/host/path API yang diperlukan; jangan mengirim secret di chat.
2. Pada Cloudflare Hyperdrive Dashboard, buka konfigurasi production dengan ID di atas dan pastikan apakah database `postgres` memang dimaksudkan. Bandingkan field database dengan endpoint Neon production `neondb` di Dashboard. Jangan menyimpan atau menyalin credential.
3. Setelah itu, korelasikan nilai API URL dengan route/Worker/backend deployment dan source artifact aktif. Baru setelah seluruh rantai konsisten lanjutkan investigasi lifecycle Prisma.

Tidak perlu mengulang Phase 6C.0–6C.2.3 untuk menutup dua blocker ini; bukti yang hilang berasal dari hosting build production dan definisi origin Hyperdrive. Tidak ada approval implementasi yang diminta.

## Safety and Working Tree

- Working tree sebelum file laporan ini: 0 staged, 57 modified tracked, 96 untracked (termasuk laporan sebelumnya); semuanya dipertahankan.
- Tidak ada `.env` atau nilai secret yang dibaca.
- Cloudflare hanya diperiksa melalui metadata GET. Tidak ada database connection/query.
- Tidak ada file source/config, Worker, Hyperdrive, DNS, database, routing atau deployment yang diubah.
- File baru: laporan ini saja.
- Neon tetap production; Supabase tetap target migrasi.

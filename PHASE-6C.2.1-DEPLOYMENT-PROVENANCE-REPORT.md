# MARCHEL STORE — PHASE 6C.2.1
## Deployment Provenance Investigation

**Tanggal:** 2 Desember 2026 (Asia/Bangkok)  
**Status:** **PARTIALLY VERIFIED — provenance source/version belum dapat dibuktikan**  
**Scope:** Investigasi read-only dan pembuatan laporan ini. Tidak ada implementasi.

## 1. Ringkasan

Cloudflare metadata menunjukkan Worker bernama `marchel-store-backend` memiliki deployment aktif 100% ke version `20ba46a8-872f-487c-8995-26fa4c63030c`, dibuat melalui alur Dashboard pada 3 November 2026. Endpoint script content yang diperiksa mengembalikan satu modul pendek berukuran 234 byte dengan handler `fetch` sederhana. Struktur itu tidak menampilkan Express, Prisma, PrismaPg, Hyperdrive, import, atau forwarding ke service lain.

Namun, endpoint content yang tersedia bukan endpoint version-specific yang memberi bukti hash/konten version `20ba...`; hash script version dari API tidak cocok dengan SHA-256 body modul yang diambil, dan API version detail hanya mengembalikan metadata/etag/resource descriptors. Maka hubungan antara modul 234 byte dengan version aktif **NOT VERIFIED**. Worker belum dapat diklasifikasikan secara pasti sebagai API production Marchel Store atau resource lain.

**PRODUCTION SOURCE MATCH: NOT VERIFIED**  
**Worker identity: E — UNKNOWN**  
**Build/deployment command: NOT VERIFIED**  
**Tidak ada file atau resource selain laporan ini yang diubah.**

## 2. Worker Identity

| Pertanyaan | Hasil | Status |
|---|---|---|
| Ada Worker bernama `marchel-store-backend`? | Ya, metadata Cloudflare mengembalikan Worker dengan nama tersebut. | VERIFIED |
| Version aktif dan traffic? | Version `20ba46a8-872f-487c-8995-26fa4c63030c`, traffic allocation 100%. Deployment ID `d5b18b3e-18ee-4ac0-bceb-3cf240306c56`. | VERIFIED dari metadata Cloudflare |
| Waktu deployment? | 2026-11-03 10:19:43 UTC (17:19:43 Asia/Bangkok). Version dibuat sekitar 1,3 detik sebelumnya. | VERIFIED dari metadata Cloudflare |
| Ada binding Hyperdrive pada konfigurasi Worker? | Binding bernama `HYPERDRIVE` menunjuk ID production yang sebelumnya diaudit sebagai target Neon. Ada juga binding `FRONTEND_URL`, `NODE_ENV`, dan secret bernama `JWT_SECRET`; nilai binding/secret tidak dibaca atau dicantumkan. | VERIFIED dari metadata binding; bukan bukti kode menggunakannya |
| Ada service binding? | Daftar binding yang dikembalikan untuk script ini tidak menunjukkan binding bertipe service. | VERIFIED pada daftar binding yang tersedia |
| Routes/domain terpasang? | Daftar Worker Domains tidak mengembalikan domain terkait. Pemeriksaan account zones menghasilkan 0 zone, jadi route berbasis zone tidak dapat diverifikasi. Workers.dev subdomain untuk script ditandai enabled. | PARTIALLY VERIFIED |
| Apakah ini API production aplikasi? | Nama, binding, dan konfigurasi mengarah ke maksud aplikasi, tetapi konten script yang diambil terlihat seperti handler statis. Tidak ada bukti yang mengikat konten tersebut ke version aktif atau custom route aplikasi. | UNKNOWN (opsi E) |

Tidak ada bukti yang cukup untuk memilih secara pasti A (API production), B (forwarder), C (placeholder), atau D (Worker lain). Struktur payload yang terlihat **tidak menunjukkan forwarder** karena tidak ada service binding/import/fetch downstream yang terlihat; tetapi status version association belum terbukti, sehingga klasifikasi final tetap **E — Unknown**.

## 3. Cloudflare Deployment Evidence

Metadata yang diperoleh melalui GET/read-only:

- Latest listed deployment: `d5b18b3e-18ee-4ac0-bceb-3cf240306c56`.
- Version deployment: `20ba46a8-872f-487c-8995-26fa4c63030c`, version number 3.
- Traffic split pada deployment tersebut: 100% untuk version itu.
- Deployment timestamp: `2026-11-03T10:19:43Z`.
- Version metadata timestamp: `2026-11-03T10:19:41Z`.
- Deployment source: `dash`; annotation menyatakan deployment dipicu oleh deployment, dan version metadata menunjukkan `last_deployed_from: dash` / trigger `version_upload`.
- Version descriptor memuat handler `fetch`, tetapi endpoint version detail tidak mengembalikan source body.
- Current script-content endpoint mengembalikan modul bernama `worker.js`, panjang body 234 byte. Struktur yang dapat diperiksa hanya `export default` dengan `async fetch(request, env, ctx)`, satu log, lalu membuat `Response`. Tidak ditemukan import/require, Express, Prisma/PrismaPg, Hyperdrive, atau `fetch` outbound pada body itu.
- SHA-256 body modul hasil pengambilan adalah `b00d1e2ce0f7df554b53d7d5cb73b6a17bbafd975c371f424ff3d01c811cbc85`. Version descriptor memberi `resources.script.etag` yang berbeda (`e35d...`). Karena semantik/transformasi ETag Cloudflare tidak dibuktikan setara dengan hash body ini, perbedaan tersebut bukan bukti bahwa isi source pasti berbeda; tetapi juga tidak dapat dipakai untuk mengesahkan hubungan source/version.
- Script settings live tidak menampilkan `main_module`; compatibility date live `2026-11-03`, compatibility flags terdaftar kosong. Wrangler config lokal menentukan `src/worker-entry.mjs` dan flags kompatibilitas. Perbedaan config itu tidak membuktikan mismatch sendiri karena artifact/build/deployment management belum diketahui.

Kesimpulan: Cloudflare metadata membuktikan deployment/version/traffic dan sumber deployment berlabel Dashboard. Metadata yang tersedia **tidak** memuat repository URL, branch, Git commit, build command, atau source revision.

## 4. Repository dan Git Provenance

### 4.1 Working tree

Branch aktif lokal: `main`. HEAD lokal: `8c82978a57df7a48b488f790964b9e0744665f72`; `origin/main` yang tersedia lokal: `1a8a5d44c49f0b9c521a197416bf5e8fe5543187`. Working tree menunjukkan HEAD lokal satu commit di depan `origin/main`, selain banyak modified/untracked files.

Remote `origin` mengarah ke GitHub repository `Haiaklfth/Marchel-Store`. URL lengkap tidak dicantumkan. Git remote tidak menghubungkan commit lokal dengan version Cloudflare yang aktif.

### 4.2 Kandidat Worker lokal

File-file berikut ada di workspace, tetapi saat pemeriksaan seluruhnya **untracked** pada branch aktif:

- `backend/src/worker-entry.mjs`
- `backend/src/worker-runtime.mjs`
- `backend/src/worker.js`
- `backend/wrangler.jsonc`

Local Wrangler config menunjuk `src/worker-entry.mjs`, yang mengimpor `worker-runtime.mjs`. Local runtime membangun Express dan Prisma dari Hyperdrive. Itu adalah bukti konfigurasi/source workspace, bukan deployment source.

Git object history yang dapat diakses memuat aktivitas atas kandidat worker sekitar 3 November hingga 15 November. Contoh: `backend/src/worker.js` pernah ditambahkan pada 3 November 15:59 +07; `worker-entry.mjs` pada 16:14 +07; config Wrangler pada 16:32 +07. Perubahan awal `worker-runtime.mjs` tercatat pada 18:18 +07, setelah timestamp deployment 17:19 +07. Sebagian riwayat berada di refs/history lokal dan tidak membuktikan file itu ada di commit yang terkait deployment. Tidak ada commit hash yang dikaitkan Cloudflare dengan version aktif.

Dengan demikian tidak dapat disimpulkan bahwa commit sebelum waktu deployment pernah di-deploy. Source `worker-runtime.mjs` yang sekarang untracked tidak dapat dipetakan ke version aktif.

## 5. CI/CD, Build Command, dan Deployment Config

- Scan lokal tidak menemukan file `.github/workflows`, GitLab CI, Cloud Build, Azure Pipelines, atau Bitbucket Pipelines.
- Root `package.json` hanya menyediakan script Vite `dev`, `build`, `lint`, dan `preview`; tidak ada script deploy Worker.
- `backend/package.json` memiliki `start`, `dev`, `test`, Prisma test scripts, dan `migrate:data`; tidak ada script `wrangler deploy`.
- `backend/wrangler.jsonc` ada sebagai file untracked dan menunjuk ke entry point lokal tadi, tetapi keberadaannya tidak membuktikan file itu dipakai ketika version 3 di-upload.
- Cloudflare version/deployment metadata menyebut source `dash`, bukan sebuah GitHub workflow/commit. Ini mendukung bahwa versi dibuat/di-deploy melalui Dashboard, namun tidak mengidentifikasi komputer, source directory, branch, commit, atau command yang digunakan sebelum upload.
- Tidak ditemukan build artifact/log deployment lokal yang dapat dikaitkan dengan version ID tersebut.

**Repository/branch yang menghasilkan deployment:** NOT VERIFIED.  
**Build command/artifact pipeline:** NOT VERIFIED.  
**Wrangler `src/worker-entry.mjs` dipakai untuk deployment ini:** NOT VERIFIED.

## 6. Source-to-Version Comparison

| Bukti | Source lokal | Cloudflare version/deployment | Arti |
|---|---|---|---|
| Entry/module | Wrangler lokal menyebut `src/worker-entry.mjs`; entry itu mengimpor runtime lokal | Version descriptor menyebut handler `fetch`; content endpoint mengembalikan modul `worker.js` | Nama module berbeda dapat terjadi karena bundling; bukan bukti mismatch sendirian |
| Ukuran/struktur | Runtime lokal membuat Express server, Prisma client, dan memakai Hyperdrive | Payload content yang diambil 234 byte, handler `fetch` sederhana tanpa dependency/DB tokens | Ketidaksesuaian bentuk kuat, tetapi payload belum diikat kriptografis ke version ID |
| Version association | File kandidat lokal untracked dan tidak ada commit mapping | Version aktif `20ba...`; resource descriptor memberi etag tanpa source body/version-specific hash yang dapat dibandingkan | Tidak dapat melakukan source diff atau membuktikan kesamaan |
| Git metadata | Branch `main`, local commit lebih maju satu commit dari `origin/main`; worker files tidak tracked pada working tree aktif | Deployment metadata source `dash`; tidak ada commit SHA/repository field | Tidak ada commit mapping |

### Apakah 234-byte script adalah runtime production yang dimaksud?

**NOT VERIFIED.** Konten yang diambil terlihat seperti Worker statis dan tidak tampak menjalankan API Marchel Store, tetapi API content yang tersedia belum membuktikan konten tersebut berasal persis dari version aktif `20ba...`. Worker domains terkait tidak ditemukan dan zone routes tidak bisa diperiksa karena daftar zone yang tersedia kosong. Karena itu tidak aman untuk menyebutnya production API, placeholder, test, atau Worker yang berbeda.

## 7. Evidence Gaps

1. Source bundle yang terikat langsung ke version aktif `20ba...`, beserta hash/artifact identity yang dapat diverifikasi.
2. Deployment record lengkap yang menyertakan source commit, repository, branch, build identifier, atau GitHub deployment/run ID.
3. Konfirmasi route/domain production yang mengirim traffic aplikasi ke Worker ini; account API tidak memberi zone route pada sesi ini.
4. Akses read-only ke Cloudflare Dashboard deployment/version details atau build logs, apabila UI menyimpan provenance/artifact yang tidak tersedia lewat endpoint saat ini.
5. Bukti apakah Worker bernama `marchel-store-backend` ini benar-benar API production yang dipakai frontend. Nama dan bindings tidak cukup untuk memastikan.
6. Hubungan antara GitHub repository/branch aktif dan proses upload Dashboard.

## 8. Recommended Next Action

Sebelum membahas perubahan lifecycle atau meminta approval implementasi:

1. Di Cloudflare Dashboard, buka Worker `marchel-store-backend` → Deployments → version aktif `20ba...`; unduh/ekspor **source artifact untuk version tersebut** dan metadata deployment yang menampilkan commit/build/source bila tersedia. Jangan bagikan secret; redaksi jika artifact memuat nilai sensitif.
2. Periksa domain/custom route yang terpasang pada Worker melalui Dashboard/zone yang benar, lalu konfirmasi apakah route tersebut adalah API Marchel Store yang digunakan frontend.
3. Cocokkan artifact/metadata itu dengan commit GitHub atau build log yang relevan. Jika deployment memang dilakukan manual, catat repository/branch/commit lokal yang digunakan saat upload, atau nyatakan tidak diketahui jika catatan tidak ada.
4. Setelah bukti version→artifact→commit dan identitas API cukup, baru lanjutkan audit lifecycle pada source yang terbukti aktif. Sampai saat itu jangan mengubah `worker-runtime.mjs` atau file alternatif lain.

Jika Cloudflare tidak menyimpan provenance tersebut, bukti minimum pengganti adalah export artifact aktif + konfirmasi owner tentang Worker/route production dan sumber upload. Tanpa itu, pertahankan `PRODUCTION SOURCE MATCH: NOT VERIFIED`.

## 9. Safety and Work Summary

- Git working tree diperiksa; modified/untracked files dipertahankan.
- Cloudflare calls hanya GET/read-only: deployment list/detail, version detail, script content/settings, bindings, Worker domains/subdomain, dan zones/routes inventory.
- Tidak ada Worker/Hyperdrive edit, deploy, database connection/query, repository code/config edit, atau secret read.
- File baru yang dibuat: `PHASE-6C.2.1-DEPLOYMENT-PROVENANCE-REPORT.md` (laporan yang diminta).
- File lain dibuat/diubah/dihapus: None.
- Database Neon tetap production; tidak ada cutover.

**Stop condition tercapai. Tidak ada implementasi Prisma lifecycle atau approval implementation yang diminta.**

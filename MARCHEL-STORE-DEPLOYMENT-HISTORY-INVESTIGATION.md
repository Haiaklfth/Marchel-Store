# Marchel Store — Deployment History Investigation

**Tanggal pemeriksaan:** 3 Desember 2026 (Asia/Bangkok)  
**Status kesimpulan:** **UNKNOWN — deployment Worker terverifikasi, tetapi deployment aplikasi frontend/API end-to-end belum terbukti.**  
**Scope:** Audit repository, Git, metadata Vercel yang terhubung, dan metadata Cloudflare Worker secara read-only.

## 1. Executive Summary

Repository menyediakan cara menjalankan frontend dan backend secara lokal. GitHub repository memiliki riwayat commit, tetapi tidak ditemukan commit khusus deployment, workflow CI/CD, atau catatan URL production. Build lokal `dist` memuat referensi `localhost`, namun tidak ada bukti yang menghubungkan build tersebut dengan situs live.

Cloudflare API mengonfirmasi bahwa resource Worker bernama `marchel-store-backend` memang pernah di-deploy: deployment terakhir yang terlihat dibuat 3 November 2026 melalui Cloudflare Dashboard, dan version yang tercatat menerima 100% traffic Worker. Subdomain `workers.dev` Worker tersebut sebelumnya juga terverifikasi aktif. Namun, bukti yang tersedia tidak menghubungkan source Worker aktif dengan backend Express/Prisma di repository, maupun membuktikan bahwa frontend production memanggil Worker itu. Jadi, **pernah ada deployment Worker Cloudflare: VERIFIED; aplikasi Marchel Store lengkap pernah live dengan URL frontend/API tertentu: NOT VERIFIED**.

Konektor Vercel pada team yang tersedia tidak menemukan project atau deployment Marchel Store. Ini bukan bukti bahwa project tidak pernah ada di team/account lain atau platform lain.

Klasifikasi yang paling akurat adalah **E — belum dapat disimpulkan dari bukti yang tersedia**. Tidak tepat menyimpulkan bahwa project hanya pernah dijalankan di localhost; ada deployment Worker. Juga belum cukup bukti untuk menyebut frontend dan backend aplikasi sudah beroperasi di production.

## 2. Repository Deployment Configuration

| Bukti | Temuan | Status |
|---|---|---|
| `README.md` | Menjelaskan project, stack, dan fitur. Tidak memuat instruksi deployment atau production URL. | VERIFIED |
| Root `package.json` | Script `dev`, `build`, `lint`, dan `preview` untuk Vite. Tidak ada script deploy/hosting. | VERIFIED |
| `backend/package.json` | Script `start` menjalankan `node src/server.js`; `dev` memakai nodemon. Tidak ada script deploy Worker. | VERIFIED |
| `backend/wrangler.jsonc` | Konfigurasi Worker bernama `marchel-store-backend`, entry `src/worker-entry.mjs`, dan binding Hyperdrive. File ada sebagai untracked pada working tree, sehingga tidak membuktikan konfigurasi ini pernah masuk commit atau menjadi artifact deployment. | VERIFIED lokal; provenance NOT VERIFIED |
| `vercel.json` | File untracked berisi SPA rewrite ke `/index.html`; tidak mengidentifikasi project atau deployment yang pernah berhasil. | VERIFIED lokal; deployment NOT VERIFIED |
| CI/CD workflow | Tidak ditemukan workflow deployment pada repository saat ini maupun file workflow yang terlacak di `HEAD`. | NOT FOUND pada repository yang diperiksa |
| Environment examples | Root `.env.example` tidak ditemukan. `backend/.env.example` hanya mencatat nama variabel backend seperti `DATABASE_URL`, `DEVELOPMENT_DATABASE_URL`, `TEST_DATABASE_URL`, `TEST_DATABASE_HOSTNAME`, `PORT`, dan `JWT_SECRET`; nilainya tidak diperiksa atau dilaporkan. Tidak ada nilai production `VITE_API_URL` di file tersebut. | VERIFIED |
| Hosting config lain | Tidak ditemukan konfigurasi project untuk Railway, Render, Netlify, Fly.io, Firebase, atau hosting lain pada file repository yang diperiksa. | NOT FOUND pada repository yang diperiksa |

Keberadaan `wrangler.jsonc` dan `vercel.json` sendiri hanya membuktikan konfigurasi lokal ada, bukan bahwa deployment berhasil.

## 3. Git Deployment Evidence

- Working tree saat pemeriksaan: **0 staged, 57 modified, 39 untracked** (96 entri status). Seluruh perubahan dipertahankan.
- Branch lokal yang tersedia: `main`, dengan `origin/main` sebagai remote-tracking branch. Remote mengarah ke repository GitHub `Haiaklfth/Marchel-Store`; URL remote disanitasi sebelum dicatat.
- Tidak ada tag Git.
- Pencarian commit message tidak menemukan catatan deployment, Vercel, Cloudflare, hosting, atau production URL. Riwayat commit berisi pekerjaan aplikasi dan checkpoint sesi; commit message tidak membuktikan kapan atau dari mana deployment dilakukan.
- File konfigurasi Worker dan Vercel yang diperiksa saat ini berstatus untracked, sehingga tidak dapat dipakai sebagai bukti bahwa konfigurasi tersebut berasal dari revision yang ter-deploy.
- Tidak ditemukan log build/deployment atau artifact provenance lokal yang menghubungkan commit tertentu ke deployment.

**Commit/source-to-deployment mapping:** NOT VERIFIED.

## 4. Hosting Platform Findings

| Platform | Bukti yang ditemukan | Kesimpulan |
|---|---|---|
| Cloudflare Workers | Cloudflare API read-only mencatat deployment Worker `marchel-store-backend`. Deployment terbaru yang dikembalikan: 3 November 2026 10:19:43 UTC, source `dash`, satu version mendapat 100% traffic. | Deployment resource Worker VERIFIED. Identitasnya sebagai API aplikasi Marchel Store dan source mapping NOT VERIFIED. |
| Cloudflare Pages | Tidak ada bukti project/deployment Pages dalam repository atau metadata yang diperiksa untuk tugas ini. | NOT FOUND pada bukti yang tersedia |
| Vercel | Konektor Vercel saat ini mencantumkan satu team yang tersedia; pencarian project `marchel` mengembalikan 0 project dan daftar deployment team mengembalikan 0 deployment. `vercel.json` lokal tidak membuktikan deployment. | Tidak ditemukan dalam scope akun/team yang terhubung; penggunaan pada team/account lain UNKNOWN. |
| Railway, Render, Netlify, Fly.io, platform lainnya | Tidak ada konfigurasi atau deployment record project yang ditemukan dalam repository/akses sesi ini. | NOT FOUND pada bukti yang tersedia; bukan bukti universal bahwa platform tidak pernah dipakai. |

Cloudflare deployment metadata menunjukkan sumber deployment berupa Dashboard (`dash`), bukan Git-linked CI record. Metadata yang diperiksa tidak menyertakan commit hash/repository reference.

## 5. Frontend Deployment Status

- Source frontend lokal memakai `VITE_API_URL`; nilai production tidak tersedia dalam repository yang diperiksa. **NOT VERIFIED**.
- Folder `dist` berisi artifact lokal. Bundle JavaScript yang diperiksa memuat `localhost`; tidak ada bukti bahwa artifact tersebut pernah dipublikasikan atau merupakan build production aktif. **Local artifact VERIFIED; production provenance NOT VERIFIED**.
- Tidak ditemukan `.vercel/project.json`, `.vercel/output`, frontend deployment record di Vercel team yang tersedia, maupun URL storefront production yang dapat dikaitkan ke repository.
- `vercel.json` hanya memiliki SPA fallback rewrite dan tidak mengonfigurasi proxy API; ini bukan bukti hosting aktif.

**Frontend pernah di-deploy:** UNKNOWN.  
**Production frontend URL:** NOT FOUND pada bukti yang tersedia.  
**Production `VITE_API_URL`:** NOT VERIFIED.

## 6. Backend Deployment Status

- Ada resource Cloudflare Worker `marchel-store-backend` dengan deployment aktif 100% traffic pada metadata deployment yang diperiksa. **Worker deployment VERIFIED**.
- Subdomain workers.dev Worker sebelumnya terverifikasi enabled. Endpoint yang dialokasikan dari metadata adalah `https://marchel-store-backend.haikalfatihhermanu.workers.dev`. Ini adalah URL Worker yang terdaftar, bukan bukti bahwa endpoint itu melayani API Marchel Store atau menerima traffic dari frontend production.
- Deployment terakhir yang diperiksa dibuat melalui Dashboard (`source: dash`); metadata yang tersedia tidak mengaitkannya dengan commit Git atau source repository.
- Pemeriksaan provenance terdahulu menemukan script content yang dapat diambil hanya sekitar 234 byte dan tampak seperti handler minimal. Karena hubungan script content tersebut dengan version aktif tidak berhasil dibuktikan, tidak dapat dipastikan apakah itu runtime aplikasi, stub, atau artifact lain.
- Backend lokal memiliki Express server script (`node src/server.js`) serta konfigurasi kandidat Cloudflare Worker. Keduanya tidak dengan sendirinya membuktikan runtime production yang menerima request.

**Worker Cloudflare pernah di-deploy:** VERIFIED.  
**Backend API Marchel Store production:** NOT VERIFIED.  
**Source runtime production sama dengan repository lokal:** NOT VERIFIED.

## 7. Production URL Findings

| Jenis URL | Temuan | Status |
|---|---|---|
| Frontend production URL | Tidak ditemukan atau dikaitkan ke deployment yang terverifikasi. | NOT FOUND |
| Backend API production URL | Nilai production `VITE_API_URL` tidak tersedia. | NOT VERIFIED |
| Worker URL | Worker memiliki endpoint workers.dev yang dialokasikan: `https://marchel-store-backend.haikalfatihhermanu.workers.dev`. | URL Worker VERIFIED; penggunaan sebagai API production NOT VERIFIED |
| URL lokal | Source/script menjalankan frontend Vite dan backend Node lokal; artifact `dist` lokal memuat `localhost`. | VERIFIED sebagai konfigurasi/artifact lokal, bukan bukti eksklusivitas localhost |
| Preview URL | Tidak ada preview deployment yang berhasil diidentifikasi. | NOT FOUND dalam bukti yang tersedia |
| URL dalam dokumentasi | README tidak mencatat production URL. Referensi hosting dalam file skill/dokumentasi tooling bukan bukti deployment Marchel Store. | NOT FOUND dalam dokumentasi project |

## 8. Current Runtime Classification

**Pilihan E — belum dapat disimpulkan karena bukti end-to-end tidak cukup.**

Alasan:

1. Cloudflare Worker deployment terbukti ada, sehingga pernyataan “semuanya hanya localhost” tidak didukung.
2. Tidak ada bukti frontend production URL/deployment atau nilai `VITE_API_URL` production.
3. Belum terbukti bahwa Worker itu adalah API Marchel Store, source-nya adalah backend Express/Prisma, atau frontend storefront mengirim request ke sana.
4. Tidak ditemukan deployment Vercel dalam team yang terhubung, tetapi cakupan konektor tidak membuktikan tidak adanya akun/team/platform lain.

Tingkat keyakinan: **tinggi** bahwa Worker bernama tersebut pernah di-deploy; **rendah/tidak cukup bukti** untuk menyimpulkan status live aplikasi frontend dan API secara keseluruhan.

## 9. Evidence and Confidence

| Pernyataan | Bukti | Confidence |
|---|---|---|
| Resource Worker pernah di-deploy | Cloudflare API deployment list; deployment source `dash`, version allocation 100%. | Tinggi |
| Ada frontend production yang aktif | Tidak ada deployment record atau URL storefront yang bisa dikaitkan. | Tidak diketahui |
| Vercel dipakai untuk project | Project/deployment tidak ditemukan pada team yang terhubung; terdapat `vercel.json` untracked saja. | Tidak terbukti |
| Production API adalah Worker workers.dev | Worker endpoint dialokasikan, tetapi nilai `VITE_API_URL` dan traffic linkage tidak diketahui. | Tidak terbukti |
| Project selama ini hanya localhost | Ada artifact lokal localhost, tetapi juga ada Worker deployment. | Tidak didukung; kesimpulan tidak dapat dibuat |
| Source Worker aktif berasal dari commit lokal | Tidak ada commit hash/artifact mapping; deployment dari Dashboard. | Tidak terbukti |

## 10. Remaining Unknowns

1. Domain frontend yang benar dan hosting yang menyajikannya.
2. Nilai host/path `VITE_API_URL` pada frontend production build yang sebenarnya.
3. Apakah deployment Worker merupakan API Marchel Store atau resource terpisah/stub.
4. Source artifact/entry point dan Git commit untuk Worker version aktif.
5. Apakah hosting lain atau account/team lain menyimpan deployment lama.
6. Apakah production URL yang pernah dipakai masih aktif sekarang.

## 11. Recommended Next Step

Minta pemilik project memeriksa Dashboard hosting yang digunakan untuk storefront dan menemukan deployment/domain production serta environment build `VITE_API_URL`. Jika tidak ada frontend deployment, dokumentasikan keputusan untuk menerbitkan frontend pada hosting yang dipilih sebelum menganggap aplikasi tersedia secara publik. Secara terpisah, ekspor/lihat source artifact dan deployment metadata Worker dari Cloudflare Dashboard untuk mengidentifikasi apakah Worker tersebut runtime API atau stub. Cukup catat URL publik dan commit/artifact metadata; jangan kirim secret.

Sampai kedua bukti itu tersedia, jangan lakukan perubahan lifecycle Prisma atau cutover database. **Neon tetap database production; Supabase tetap target migrasi.**

## Safety and Change Record

- Audit repository, Git, Vercel connector, dan Cloudflare deployment metadata bersifat read-only.
- Tidak ada source/configuration, database, DNS, Worker, Hyperdrive, deployment, atau routing yang diubah.
- Tidak ada credentials/secrets yang dibaca atau dicatat.
- File baru: `MARCHEL-STORE-DEPLOYMENT-HISTORY-INVESTIGATION.md`.
- Working tree sebelum pembuatan laporan: 0 staged, 57 modified, 39 untracked; semua perubahan yang sudah ada dipertahankan.

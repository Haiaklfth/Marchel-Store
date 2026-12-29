# MARCHEL STORE — PHASE 6C.2.8
## Post-Push Deployment Verification

**Tanggal:** 3 Desember 2026 (Asia/Bangkok)  
**Final decision:** **BLOCKED — ADDITIONAL EVIDENCE REQUIRED**  
**Scope:** Read-only Git, Cloudflare Pages deployment/configuration/log metadata, and attempted HTTP inspection. No deployment or configuration change.

## 1. Executive Summary

Push pengguna mencapai Cloudflare Pages: Pages deployment terbaru dipicu oleh `github:push` untuk commit `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0` (`feat add new visual frontend`), sama dengan local `HEAD` dan cached `origin/main`. Commit tersebut berisi perubahan UI frontend.

Namun build production deployment terbaru **gagal**. Build command `npm run build` menjalankan Vite, yang gagal memuat `vite.config.js` karena production `VITE_API_URL` tidak tersedia: `VITE_API_URL wajib dikonfigurasi untuk production build.` Project Pages tidak memiliki entry variable pada konfigurasi production `env_vars` yang diperiksa. Build stage gagal dan deploy stage tidak berjalan.

Cloudflare Pages menandai deployment terbaru yang gagal sebagai `latest_deployment`, sementara `canonical_deployment` tetap deployment sukses sebelumnya dari commit `8c82978` (`feat(database): add bank account and order transfer snapshot`). Commit itu tidak mengubah frontend dibanding deployment lama `1a8a5d4`. Ini menjelaskan mengapa tampilan produksi masih lama: perubahan UI terbaru sudah di-push, tetapi tidak pernah dipublikasikan oleh build yang gagal; deployment sukses sebelumnya tetap canonical menurut metadata Pages.

Koneksi HTTP ke production domain dan deployment URLs tidak dapat diinspeksi melalui web tool pada sesi ini. Karena itu konten/asset yang benar-benar dikirim ke browser dan kemungkinan cache belum diverifikasi.

## 2. Previous Deployment Baseline

Baseline Phase 6C.2.7:

- Pages project `marchel-store`, repository GitHub, production branch `main`.
- Sebelumnya production deployment `5df93d4e-ef4c-480f-b272-1d5901c340d2` sukses dari commit `1a8a5d4` pada 3 November 2026.
- Build: `npm run build`; root directory kosong (repository root); output `dist`.
- Perubahan UI saat itu belum mencapai GitHub branch.

Status baseline working tree tidak dipakai karena keadaan berubah setelah push; status aktual diperiksa pada awal dan akhir fase ini.

## 3. GitHub Latest Commit Verification

| Pemeriksaan | Hasil | Status |
|---|---|---|
| Local branch | `main` | VERIFIED |
| Local `HEAD` | `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0` | VERIFIED |
| Cached `origin/main` | `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0` | VERIFIED |
| Local branch sync terhadap cached `origin/main` | SHA identik | VERIFIED |
| Commit message | `feat add new visual frontend` | VERIFIED |
| Commit setelah `1a8a5d4` | `8c82978` database/schema/migration; lalu `3f1ba5d` dengan perubahan UI dan konfigurasi frontend | VERIFIED |
| Perubahan UI masuk commit terbaru | Ya; commit 3f1ba5d mengubah beragam komponen, halaman, CSS, routing, `index.html`, dan `vite.config.js` | VERIFIED |
| Local tracked worktree changes | 0 modified; status sebelum fase hanya memiliki untracked files | VERIFIED |
| Remote GitHub branch live terbaru | `git ls-remote` gagal dengan exit code 128; tidak dilakukan fetch/pull | NOT VERIFIED secara independen |
| Bukti push mencapai Cloudflare Pages | Deployment trigger `github:push` untuk SHA 3f1ba5d | VERIFIED |

Cloudflare Pages menerima push dengan SHA yang sama seperti `HEAD` dan cached `origin/main`. Ini membuktikan push tersebut mencapai integrasi Pages, meskipun pembacaan live GitHub ref secara independen terhalang.

## 4. Cloudflare Pages Latest Deployment Verification

Pages project metadata:

- Project: `marchel-store`.
- Repository: `Haiaklfth/Marchel-Store`.
- Production branch: `main`.
- Project domain: `marchel-store.pages.dev`.

Deployment history terbaru:

| Peran | Deployment | Commit | Waktu (UTC) | Status | Catatan |
|---|---|---|---|---|---|
| Latest attempt | `597e2a6d-aa09-4be8-b5f2-3f6b5faaf8e8` | `3f1ba5d4dafa5b20b0ba6f00e263cf94c8337de0` | 2026-12-03 13:28:16 | **failure** | Production; trigger `github:push`; build gagal |
| Canonical production | `61d64ea5-1c2d-4ee0-80a0-c98c3dd55de6` | `8c82978a57df7a48b488f790964b9e0744665f72` | 2026-12-03 13:21:31 | **success** | Ditandai `canonical_deployment` oleh API project |
| Sebelum migrasi tampilan | `5df93d4e-ef4c-480f-b272-1d5901c340d2` | `1a8a5d44c49f0b9c521a197416bf5e8fe5543187` | 2026-11-03 07:27:35 | success | Deployment lama dari baseline |

Deployment terbaru menggunakan commit yang sama dengan cached `origin/main`, tetapi tidak sama dengan canonical deployment sukses karena proses build gagal. Preview deployment list tidak mengembalikan deployment.

## 5. Build Verification

Konfigurasi Pages yang dibaca ulang:

- Build command: `npm run build`.
- Root directory: repository root (nilai kosong).
- Output directory: `dist`.
- Framework metadata: `react-router`.

Konfigurasi ini masih selaras dengan root `package.json` (`build: vite build`) dan root `vite.config.js`. Build logs deployment terbaru menunjukkan:

1. `queued`: success.
2. `initialize`: success.
3. `clone_repo`: success.
4. Menjalankan `npm run build`.
5. Vite gagal memuat `/opt/buildhome/repo/vite.config.js`.
6. Error: `VITE_API_URL wajib dikonfigurasi untuk production build.`
7. `build`: failure, command exit code 1.
8. `deploy`: idle/tidak dijalankan.

Pages project production `deployment_configs.production.env_vars` tidak mencantumkan variable apa pun. Nilai environment tidak dibaca. Build log dan konfigurasi sama-sama mendukung bahwa `VITE_API_URL` tidak tersedia untuk build ini.

**Root cause build failure: VERIFIED.** Commit terbaru menambahkan production guard di `vite.config.js`, tetapi Pages production build belum memiliki `VITE_API_URL`. Tidak ada bukti build berhasil dari source baru, dan tidak ada artifact baru yang dipublikasikan.

## 6. Production URL Verification

Pages API metadata menyatakan:

- Production domain: `https://marchel-store.pages.dev`.
- URL deployment gagal terbaru: `https://597e2a6d.marchel-store.pages.dev`.
- URL canonical deployment sukses sebelumnya: `https://61d64ea5.marchel-store.pages.dev`.

Percobaan HTTP/web inspection terhadap ketiga URL tidak berhasil pada akses sesi ini. Karena itu:

- Respons HTTP dan asset hash production domain: NOT VERIFIED.
- Perbandingan asset antara production domain dan deployment URL: NOT VERIFIED.
- Tampilan browser aktual: NOT VERIFIED.
- Penyebab cache: NOT VERIFIED; tidak ada cache purge atau kesimpulan cache tanpa bukti.

Metadata `canonical_deployment` menunjukkan deployment sukses `61d64ea5` sebagai canonical production setelah percobaan baru gagal. Ini adalah bukti control-plane mengenai deployment aktif, bukan pemeriksaan langsung bytes yang diterima browser.

## 7. Root Cause Analysis

### Penyebab yang terbukti

Perubahan UI telah di-push pada commit `3f1ba5d`; Cloudflare Pages menerima push itu dan mencoba production build. Build gagal karena production Vite config menolak build tanpa `VITE_API_URL`. Karena build tidak mencapai stage deploy, Pages mempertahankan deployment sukses canonical sebelumnya dari `8c82978`, yang hanya berisi perubahan database dan tidak mengandung pembaruan frontend dibanding deployment UI lama `1a8a5d4`.

Dengan demikian, tampilan lama dijelaskan oleh **deployment baru gagal sebelum publish**, bukan bukti cache. Cache belum dapat diuji.

### Bukti minimum tambahan sebelum deployment action

Production API origin yang benar masih harus ditetapkan/diambil dari backend yang berwenang. Phase 6C.2.2–6C.2.6 belum memverifikasi API origin frontend dan identitas source Worker; jangan menebak nilai `VITE_API_URL`. Setelah nilai origin resmi diketahui, pemilik dapat mengatur Pages production build environment melalui mekanisme yang disetujui. Fase ini tidak mengubah setting tersebut.

## 8. Evidence Matrix

| Area | Expected | Actual Evidence | Status | Notes |
|---|---|---|---|---|
| Git latest commit | UI commit terbaru ada di `main` | Local HEAD dan cached `origin/main` = 3f1ba5d; Pages menerima `github:push` SHA sama | VERIFIED | Live `ls-remote` tidak berhasil; tidak fetch |
| UI commit content | Commit berisi perubahan UI yang dimaksud | Git diff commit berisi perubahan UI dan `vite.config.js` | VERIFIED | Perubahan telah di-commit dan push-trigger diterima |
| Pages latest deployment | Deploy SHA cocok dengan latest commit | Deployment 597 memakai SHA 3f1ba5d | VERIFIED | Status deployment failure |
| Canonical production | Latest success dari commit terbaru | Canonical masih deployment 61, commit 8c82978 | CONFLICTING EVIDENCE | Latest attempt failed; latest commit belum jadi canonical |
| Build configuration | Root Vite build menghasilkan dist | `npm run build`, root, output `dist` | VERIFIED | Tidak ada bukti konfigurasi folder salah |
| Build result | Build baru sukses | Build stage failure; Vite config meminta `VITE_API_URL` | VERIFIED failure | Deploy stage idle |
| Production env var | `VITE_API_URL` tersedia | Project production env-var entries kosong; build error menyatakan required var tidak tersedia | VERIFIED missing for this build | Value tidak diperiksa |
| HTTP rendering | URL alias dan deployment URL melayani asset terbaru | HTTP tool tidak dapat membuka URLs | NOT VERIFIED | Jangan simpulkan cache |
| Root cause tampilan lama | New UI deployment gagal, canonical lama bertahan | Commit baru → failed build; canonical sukses masih 8c database-only | VERIFIED dari control-plane/logs | Browser bytes belum diverifikasi langsung |

## 9. Recommended Next Action

Konfirmasi production API origin yang benar terlebih dahulu—jangan mengisi nilai tebakan. Setelah nilai resmi tersedia, pemilik dapat menambahkan `VITE_API_URL` ke environment **Production** Cloudflare Pages dan memicu build melalui workflow normal. Setelah itu, verifikasi bahwa deployment baru:

1. berasal dari commit `3f1ba5d` atau commit UI yang disetujui,
2. lulus tahap build dan deploy,
3. menjadi canonical production,
4. melayani asset baru pada production domain.

Ini rekomendasi saja. Tidak ada setting atau deployment yang diubah pada fase ini.

## 10. Working Tree Preservation

Status sebelum investigasi:

- Staged: **0**
- Modified tracked: **0**
- Untracked: **13**
- Total status entries: **13**

Status setelah pembuatan laporan:

- Staged: **0**
- Modified tracked: **0**
- Untracked: **14**
- Total status entries: **14**

Satu-satunya tambahan adalah laporan ini. Semua file untracked yang telah ada dipertahankan; tidak ada source/configuration yang diedit.

Tidak ada perubahan Cloudflare Pages, DNS, Worker, Hyperdrive, database, environment, atau deployment. Tidak ada secret/credential yang dibaca atau dicantumkan.

## 11. Final Decision

# BLOCKED — ADDITIONAL EVIDENCE REQUIRED

Penyebab build gagal telah teridentifikasi dan dibuktikan. Namun `VITE_API_URL` production yang benar belum terverifikasi, sehingga belum aman untuk mengusulkan nilai configuration tertentu. HTTP asset verification juga belum tersedia. Setelah API origin resmi dikonfirmasi, perubahan setting Pages dan deployment memerlukan persetujuan tindakan deployment terpisah.

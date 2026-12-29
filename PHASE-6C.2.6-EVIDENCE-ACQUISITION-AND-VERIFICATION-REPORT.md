# MARCHEL STORE — PHASE 6C.2.6
## Evidence Acquisition & Verification Report

**Tanggal:** 3 Desember 2026 (Asia/Bangkok)  
**Final decision:** **BLOCKED — ADDITIONAL EVIDENCE REQUIRED**  
**Scope:** Targeted, read-only evidence acquisition. No production DB query or resource change.

## 1. Executive Summary

Pemeriksaan baru menghasilkan dua bukti penting:

1. Cloudflare version detail untuk active version mengonfirmasi bahwa resource version tersebut memiliki binding `HYPERDRIVE` ke ID production yang diberikan. Ini membuktikan konfigurasi binding pada version, tetapi tidak membuktikan script membaca/menggunakannya atau menyediakan source code version tersebut.
2. Neon control-plane API mengonfirmasi branch `production` pada project yang ditargetkan berstatus `ready`, dan daftar database pada branch itu memuat `neondb`. Metadata Hyperdrive yang diperiksa kembali tetap mencatat database `postgres`. Dengan demikian nama database yang dikonfigurasi Hyperdrive **berkonflik** dengan satu-satunya nama database yang dilaporkan Neon untuk branch itu. Tidak ada query ke database production.

Belum ditemukan frontend production URL atau nilai production `VITE_API_URL`. Source/artifact aktif Worker tetap belum terhubung ke source local atau commit. Karena dua blocker utama masih terbuka dan Hyperdrive mismatch kini terkonfirmasi lintas control plane, keputusan akhir adalah **BLOCKED**.

## 2. Previous Evidence Baseline

Laporan Phase 6C.2.1–6C.2.5 dan `MARCHEL-STORE-DEPLOYMENT-HISTORY-INVESTIGATION.md` ditinjau. Baseline relevan:

- Worker bernama `marchel-store-backend`; active version `20ba46a8-872f-487c-8995-26fa4c63030c`; traffic allocation 100%; deployment source Dashboard.
- Konten script sekitar 234 byte pernah diambil dari endpoint non-version-specific. Hash konten tidak cocok dengan version ETag menurut Phase 6C.2.1, sehingga hubungan konten itu ke active version tidak terbukti.
- Frontend production URL dan production `VITE_API_URL` belum ditemukan; Vercel scope yang tersedia sebelumnya tidak menunjukkan project/deployment terkait.
- Hyperdrive production ID `44ce2f5f514a4536bc892bf1c7a9030d`; host diketahui cocok dengan endpoint Neon, namun database field `postgres`, bukan `neondb`.

Tidak ada baseline lama yang diubah atau diulang tanpa kebutuhan baru. Pemeriksaan baru dipusatkan pada version resource metadata/API schema, Neon branch database list, dan status repository.

## 3. Investigation Strategy

### Bukti sudah tersedia

- Metadata deployment/version Worker, binding ID, source `dash`, dan version ETag.
- Source lokal Worker candidate dan Wrangler config, keduanya untracked.
- Frontend source lokal memakai `VITE_API_URL`; tidak ada bukti nilai production.
- Hyperdrive GET metadata menyebut host Neon yang dikenal dan database `postgres`.

### Bukti yang masih hilang

- Source/artifact yang secara langsung diikat ke active Worker version.
- Hosting domain frontend dan production build value `VITE_API_URL`.
- Penjelasan otoritatif untuk nama database Hyperdrive dibanding daftar database Neon production.

### Pemeriksaan baru yang berpotensi menutup gap

- GET Cloudflare active version detail dan OpenAPI schema untuk mengetahui apakah API menyediakan version-scoped source content.
- GET Cloudflare Hyperdrive metadata terbaru.
- Neon control-plane read-only branch dan database list untuk mengonfirmasi nama database pada branch production tanpa membuka koneksi SQL.
- Cek hosting dan repository yang tersedia untuk mencari bukti frontend deployment baru.

Tidak ada secret, connection string, atau password yang dibaca atau dicatat.

## 4. Active Worker Source Findings

### Metadata version aktif — VERIFIED

Cloudflare GET untuk version `20ba46a8-872f-487c-8995-26fa4c63030c` menghasilkan:

- Version number: `3`.
- Source upload: `dash`.
- Script descriptor: ETag tersedia; handler `fetch`; `last_deployed_from` bernilai Dashboard.
- Version resources memiliki binding `HYPERDRIVE` ke `44ce2f5f514a4536bc892bf1c7a9030d`.
- Deployment record yang sama mengalokasikan 100% traffic ke version ini.

Ini bukti langsung bahwa **active version dikonfigurasi dengan binding Hyperdrive tersebut**. Metadata binding bukan bukti bahwa handler code menggunakan binding.

### Kemampuan API mengambil source version — NOT VERIFIED

Cloudflare OpenAPI schema yang diperiksa menunjukkan:

- `GET /accounts/{account_id}/workers/scripts/{script_name}/versions/{version_id}` menerima version ID dan mengembalikan metadata/resource descriptor, termasuk ETag dan binding, tetapi response schema tidak menyediakan isi source module.
- `GET /accounts/{account_id}/workers/scripts/{script_name}/content/v2` hanya memiliki parameter account dan script name; tidak ada `version_id`. Ini adalah endpoint content script, bukan bukti version-scoped content.

Karena itu, source 234-byte yang pernah diperoleh dari endpoint content tidak dapat secara langsung disamakan dengan source active version. Ketidakcocokan digest/ETag yang tercatat pada Phase 6C.2.1 memperkuat bahwa asosiasi tersebut tidak dapat diasumsikan.

### Hubungan dengan source lokal — NOT VERIFIED

Local `backend/src/worker-entry.mjs`, `backend/src/worker-runtime.mjs`, `backend/src/worker.js`, dan `backend/wrangler.jsonc` masih merupakan source/config workspace; file Worker dan Wrangler tersebut berstatus untracked. Version metadata menyebut Dashboard upload dan tidak memberi commit, repo, branch, command build, atau source hash yang dapat dicocokkan dengan source lokal.

### Jalur bukti lanjutan yang diperlukan

Pemilik akun Cloudflare perlu membuka **Workers & Pages → `marchel-store-backend` → Deployments/Versions → active version `20ba…`** dan memeriksa apakah Dashboard menyediakan view/export source yang version-specific. Jika tidak, diperlukan artifact asli dari mesin/pipeline yang melakukan Dashboard upload atau bukti audit/upload yang mengikat artifact/hash ke version ETag. Jangan memakai current script content endpoint sebagai pengganti kecuali dapat dibuktikan version-nya identik.

## 5. Frontend Production API Origin Findings

### Pemeriksaan baru

- Public web search untuk repository/project/API URL tidak menemukan indexed result; direct repository page tidak dapat diakses melalui web tool. Ini membatasi pencarian publik dan bukan bukti bahwa repo/site tidak ada.
- Vercel connector scope tetap tidak menunjukkan project atau deployment Marchel Store berdasarkan pencarian sebelumnya; tidak ada hosting project baru yang ditemukan dalam pemeriksaan yang tersedia.
- Repository dan laporan baseline tidak mengungkap production storefront domain. `src/services/api.js` hanya membuktikan source lokal menggunakan `VITE_API_URL`; build value disuntikkan saat build dan tidak ada di source.
- Worker workers.dev endpoint yang pernah dibuktikan adalah alamat resource Worker, tetapi tidak ada deployment frontend atau browser request yang menghubungkannya ke Marchel Store.

**Frontend pernah/masih dideploy publik:** NOT VERIFIED.  
**Frontend production URL:** NOT VERIFIED.  
**Production `VITE_API_URL`:** NOT VERIFIED.  
**Frontend production mengarah ke Worker ini:** NOT VERIFIED.

### Akses yang dibutuhkan

Pemilik perlu memberikan nama provider/account dan domain storefront production, atau secara lokal memeriksa hosting Dashboard deployment/build settings. Berikan hanya domain frontend dan scheme/host/path API `VITE_API_URL`; jangan kirim environment secret atau token. Bukti tersebut diperlukan untuk mencocokkan browser API origin dengan endpoint Worker.

## 6. Hyperdrive Database Identity Findings

### Cloudflare metadata — VERIFIED

GET terbaru untuk Hyperdrive production menunjukkan:

- ID `44ce2f5f514a4536bc892bf1c7a9030d`.
- Version binding name `HYPERDRIVE` mengarah ke ID yang sama.
- Origin host exact-matches endpoint Neon production yang telah diketahui.
- Port `5432`.
- Origin database `postgres`.
- Origin connection limit `20`; caching metadata `disabled: false`.

Host hanya dibandingkan secara internal dengan nilai endpoint yang sudah ada; tidak ada credential atau connection string yang ditampilkan. Tidak ada konfigurasi yang diubah.

### Neon metadata — VERIFIED

Neon control-plane API GET untuk project `broad-firefly-28654066`, branch ID `br-twilight-scene-azcc5h27` mengonfirmasi:

- Branch name `production`, project ID cocok, state `ready`.
- Daftar PostgreSQL databases pada branch tersebut mengembalikan satu database: `neondb` (owner `neondb_owner`).

Ini metadata control plane, bukan query SQL. Tidak ada production database connection yang dilakukan.

### Perbandingan — CONFLICTING EVIDENCE

Cloudflare Hyperdrive diarahkan ke host endpoint Neon yang diketahui, tetapi konfigurasi database-nya `postgres`; Neon API untuk project/branch production yang sama hanya mencantumkan `neondb`. Tidak ditemukan metadata yang menjelaskan perbedaan. Karena konfigurasi origin secara eksplisit berbeda, Hyperdrive tidak dapat dinyatakan mengarah ke database aplikasi yang diharapkan. Jangan menyimpulkan penyebabnya atau mengubah configuration tanpa konfirmasi pemilik.

## 7. Evidence Matrix

| Target | Previous Status | New Evidence | Final Status | Remaining Gap |
|---|---|---|---|---|
| Worker active version/deployment | VERIFIED sebagai resource/version; source mapping NOT VERIFIED | Version-scoped GET mengonfirmasi active version 3, Dashboard source, 100% allocation dari deployment record | VERIFIED untuk metadata deployment | Tidak ada Git/artifact commit mapping |
| Worker version binding | Binding/resource hubungan sebelumnya diketahui pada setting | Active version resources secara langsung mencantumkan `HYPERDRIVE` dan ID production yang sama | VERIFIED — binding configuration | Tidak membuktikan code version memakai binding |
| Active source/artifact | 234-byte content tidak terikat ke version | Version detail hanya mengembalikan metadata/ETag/resources; official API schema content path tidak memiliki parameter version ID; digest mismatch tetap berlaku dari baseline | NOT VERIFIED | Perlu version-specific source/export atau original upload artifact dengan hash/ETag linkage |
| Frontend production domain | NOT VERIFIED | Pencarian publik tidak menghasilkan hasil; Vercel scope yang tersedia tidak menemukan project; lokal hanya menunjukkan konfigurasi | NOT VERIFIED | Perlu storefront host/deployment Dashboard dari pemilik |
| Production VITE_API_URL | NOT VERIFIED | Tidak ada production build environment atau browser trace baru | NOT VERIFIED | Perlu sanitized production build setting atau live Network request |
| Frontend → Worker link | NOT VERIFIED | Worker endpoint/resource ada, tetapi API URL tidak tersedia | NOT VERIFIED | Perlu API origin dan bukti request/hosting mapping |
| Hyperdrive host/port | PARTIALLY/previously VERIFIED | GET terbaru exact-match host Neon endpoint yang diketahui, port 5432 | VERIFIED untuk host/port metadata | Branch identity berasal dari endpoint mapping baseline, bukan field project ID di Hyperdrive |
| Neon production branch/database | Diketahui dari baseline | Neon control-plane confirms branch `production` ready dan satu database `neondb` | VERIFIED dari Neon metadata | Tidak ada query database (sengaja) |
| Hyperdrive database name | CONFLICTING (`postgres` vs expected `neondb`) | Fresh Cloudflare GET says `postgres`; Neon API list says `neondb` only | CONFLICTING EVIDENCE | Pemilik harus menjelaskan/mengonfirmasi intended origin DB; tidak mengubah Hyperdrive |

## 8. Newly Acquired Evidence

### Benar-benar baru pada Phase 6C.2.6

1. **Cloudflare active version detail:** ETag, handler metadata, Dashboard upload source, dan resource bindings untuk version `20ba…`; khususnya binding `HYPERDRIVE` → production Hyperdrive ID.
2. **Cloudflare API shape:** version detail route tidak menyajikan source modules; content v2 route tidak menerima `version_id`. Ini menjelaskan secara teknis mengapa API content sebelumnya tidak mengikat script 234-byte ke active version.
3. **Neon control-plane confirmation:** branch ID bernama `production`, state `ready`; database list branch tersebut berisi `neondb` saja.
4. **Fresh Hyperdrive GET:** mengulang metadata `postgres` dan host/port tanpa membaca credential; kini mismatch dapat dibandingkan langsung dengan Neon database list baru.

### Hanya baseline yang dikutip ulang

- Deployment Cloudflare 3 November 2026, version 100% traffic, source `dash`.
- Source content 234 byte dan digest/ETag mismatch yang dicatat Phase 6C.2.1.
- Frontend source memakai `VITE_API_URL`, Vercel scope tidak menemukan project, dan build lokal memuat `localhost`.
- Source Worker lokal Express/PrismaPg/Hyperdrive berstatus untracked.

Tidak ada klaim baru bahwa aplikasi end-to-end production berjalan.

## 9. Remaining Evidence Gaps

1. **Active Worker source:** version-specific source artifact atau provenance yang memetakan exact module hash ke version ETag `20ba…`; kemudian bandingkan dengan commit/source lokal.
2. **Frontend:** domain storefront dan hosting project yang benar, production build `VITE_API_URL`, serta bukti browser/API request ke Worker atau backend lain.
3. **Hyperdrive origin database:** konfirmasi read-only dari pemilik Cloudflare/Neon mengapa Hyperdrive menyebut `postgres` sedangkan Neon production branch hanya menunjukkan `neondb`. Jangan berikan password/URL lengkap.

Setelah mendapat source artifact dari Dashboard/original upload pipeline, atau hosting/build evidence, lakukan satu review terarah untuk menghubungkan metadata. Jangan mengulang pemeriksaan API content endpoint yang tidak memiliki `version_id` parameter.

## 10. Working Tree Preservation

Git status tepat sebelum investigasi:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **42**
- Total: **99**

Git status tepat setelah pemeriksaan dan pembuatan laporan:

- Staged: **0**
- Modified tracked: **57**
- Untracked: **43**
- Total: **100**

Kenaikan satu untracked file adalah laporan ini. Seluruh perubahan sebelumnya dipertahankan. Tidak ada source/config project yang berubah.

Cloudflare dan Neon hanya diperiksa melalui metadata read-only. Tidak ada database query, Cloudflare mutation, deployment, DNS, Hyperdrive, Worker, atau environment setting yang diubah.

## 11. Final Decision

# BLOCKED — ADDITIONAL EVIDENCE REQUIRED

Walau binding active version dan database Neon pada branch production kini terverifikasi dari metadata, tiga closure belum lengkap: source aktif tidak tersedia secara version-specific, frontend production API origin belum diketahui, dan database Hyperdrive `postgres` bertentangan dengan database Neon branch `neondb`.

**Tindakan minimum berikutnya:** pemilik menyediakan (a) source/artifact Cloudflare yang terikat ke active version, (b) hosting/domain frontend dan nilai origin production `VITE_API_URL` yang disanitasi, serta (c) konfirmasi intended database Hyperdrive dari Dashboard/configuration owner. Tidak perlu mengirim credential.

Neon tetap production database. Supabase tetap target migrasi. Tidak ada implementasi atau cutover yang dimulai.

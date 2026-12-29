# MARCHEL STORE — PHASE 6C.1
## Target Architecture & Supabase Migration Plan

**Tanggal audit:** 2 Desember 2026 (Asia/Bangkok)  
**Status:** **SELESAI — perencanaan saja; tidak ada implementasi atau operasi database**  
**Keputusan fase:** Rancangan ini bukan persetujuan untuk Phase 6C.2 atau cutover.

## 1. Executive Summary

Target yang direncanakan adalah mempertahankan React/Vite, Express, Prisma ORM 7 dan Cloudflare Workers, dengan alur koneksi production beralih dari Hyperdrive → Neon ke Hyperdrive → Supabase Direct PostgreSQL. Uji non-production sebelumnya dilaporkan berhasil pada Supabase Direct melalui Hyperdrive; bukti itu membuktikan jalur koneksi untuk pengujian yang dilaporkan, bukan kesiapan beban atau source production.

**Keputusan lifecycle Prisma:** gunakan **Prisma Client dan adapter baru per Worker invocation**, bukan module-scope singleton. Prisma ORM 7 secara eksplisit menunjukkan instance per request pada Workers/edge; Cloudflare juga menyarankan client dibuat di dalam handler dan tidak di global scope. Prisma menyebut `ctx.waitUntil(prisma.$disconnect())` untuk temporary Prisma Client di Cloudflare Workers. Namun, interaction cleanup PrismaPg dengan akhir invocation perlu dibuktikan di Worker test yang sama dengan pola production sebelum implementasi/cutover. Dokumen ini tidak mengubah factory atau runtime.

**Rekomendasi:** layak melanjutkan ke persiapan implementasi setelah approval terpisah, tetapi **belum layak cutover**. Blocker utama: source deployed belum dicocokkan dengan source lokal; lifecycle/cleanup dan concurrency belum cukup dibuktikan; data source setelah backup 1 Desember 2026 belum direkonsiliasi; alur fitur aplikasi di Supabase dan migration workflow untuk target Supabase belum disiapkan.

## 2. Current Architecture

### 2.1 Peta aktual dan tingkat bukti

| Komponen | Temuan | Status |
|---|---|---|
| Frontend | React/Vite menggunakan Axios di `src/services/api.js`; production build mewajibkan `VITE_API_URL`. Browser mengakses API HTTP, bukan database langsung. | VERIFIED dari repository |
| API | `backend/src/app.js` membangun Express app dan memasang auth, order, katalog, serta admin routes. Prisma instance diinjeksi ke app/middleware/routes. | VERIFIED dari repository |
| Worker entry | `backend/src/worker-entry.mjs` mengekspor `worker-runtime.mjs`; Wrangler production config lokal menunjuk entry ini. | VERIFIED dari repository; source config untracked |
| Worker runtime lokal | `worker-runtime.mjs` menyimpan `workerHandlerPromise` di module scope, membangun Express handler satu kali per isolate, dan membuat satu Prisma Client dari binding Hyperdrive. Tidak terlihat `ctx.waitUntil()` atau `$disconnect()`. | VERIFIED pada file lokal; file untracked |
| Production Worker source live | Metadata Worker/Deployment dapat diperiksa, tetapi source deployment tidak berhasil dicocokkan dengan file lokal. | NOT VERIFIED |
| Prisma factory | `backend/src/prismaClient.js` membuat `PrismaPg({ connectionString })` dan `PrismaClient({ adapter })`; tidak ada pool sizing/timeout khusus pada factory. | VERIFIED dari repository |
| Worker binding lokal | `backend/wrangler.jsonc` mengikat `HYPERDRIVE` ke konfigurasi production yang dilaporkan sebagai target Neon. | VERIFIED dari file lokal dan metadata Cloudflare; source untracked |
| Hyperdrive production | API metadata menunjukkan Worker `marchel-store-backend` memakai binding `HYPERDRIVE` ke ID production yang diaudit; target diklasifikasikan Neon, port 5432, origin limit 20. | VERIFIED dari metadata Cloudflare read-only |
| Hyperdrive test | Konfigurasi test terpisah menunjuk ke Hyperdrive test; metadata menunjukkan target Supabase, port 5432, origin limit 20 dan caching ditandai disabled. | VERIFIED dari file lokal dan metadata read-only |
| Test ke Supabase Direct | Pengguna melaporkan identitas Supabase PostgreSQL 17.12, SSL aktif, tabel dan row count sesuai, 10/10 request HTTP 200, serta satu request tambahan dengan cleanup log yang ID-nya cocok. | PARTIALLY VERIFIED (laporan pengguna) |
| Cleanup test | Satu cleanup tambahan memiliki response dan event cleanup dengan ID cocok; 9 cleanup dari batch terdahulu tidak terverifikasi. | PARTIALLY VERIFIED |
| Prisma CLI production | `prisma.production.config.ts` mensyaratkan `PRODUCTION_MIGRATION_DATABASE_URL` dan memvalidasi target langsung Neon tertentu. | VERIFIED dari repository |
| Environment lokal Node | `backend/src/prisma.js` memakai `DEVELOPMENT_DATABASE_URL`; `server.js` menjalankan Express dan disconnect saat shutdown. | VERIFIED dari repository |
| Test migration config | `prisma.test.config.ts` membatasi host/role/database ke Neon test dan membandingkan target terhadap URL production bila tersedia. | VERIFIED dari repository |
| Preview/Staging | Tidak ditemukan konfigurasi Wrangler preview/staging khusus dalam file yang diperiksa. | NOT VERIFIED / belum tampak di repository |
| Data freshness | Backup yang menjadi dasar restore berasal dari 1 Desember 2026; perubahan sumber setelah waktu backup belum direkonsiliasi. | NOT VERIFIED |

### 2.2 Konfigurasi dan dependensi relevan

Repository menyatakan Prisma, Prisma Client, `@prisma/adapter-pg` versi 7.10.1 dan `pg` 8.23.1; Express 5.3.0. Schema menggunakan PostgreSQL, dua enum (`UserRole`, `OrderStatus`), delapan model aplikasi (`User`, `Product`, `Category`, `Cart`, `CartItem`, `Order`, `OrderItem`, `BankAccount`) beserta relasi. Project memiliki lima direktori migration SQL.

Wrangler production config lokal menetapkan Worker `marchel-store-backend`, entry `src/worker-entry.mjs`, flags `nodejs_compat` dan `enable_nodejs_http_server_modules`, serta binding `HYPERDRIVE`. Worker test memiliki nama/config dan Hyperdrive ID tersendiri. Metadata deployment Cloudflare yang tersedia mencatat deployment terbaru pada 3 November 2026; ini bukan indikator health atau bukti source deployment identik.

`.env.example` dan kode mengungkap nama konfigurasi seperti `DEVELOPMENT_DATABASE_URL`, `TEST_DATABASE_URL`, `TEST_MIGRATION_DATABASE_URL`, `TEST_DATABASE_HOSTNAME`, `NEON_DATABASE_URL`, `PRODUCTION_MIGRATION_DATABASE_URL`, `VITE_API_URL`, serta Worker vars/secrets `HYPERDRIVE`, `JWT_SECRET`, `FRONTEND_URL`, `NODE_ENV`. Nilai secret tidak diperiksa atau dicantumkan.

Skrip `backend/scripts/migrate-local-to-neon.js` adalah skrip arah **local → Neon**, bukan Neon → Supabase. Daftar tabel/kolomnya juga tidak mencakup `BankAccount` dan kolom snapshot transfer pada `Order` yang ada dalam schema terkini. Jangan gunakan skrip itu untuk migrasi target ini tanpa perancangan, review dan approval tersendiri.

## 3. Target Architecture

```mermaid
flowchart LR
  Browser[React + Vite] -->|HTTPS API; VITE_API_URL| Worker[Cloudflare Worker]
  Worker --> Express[Express app]
  Express --> Prisma[Prisma ORM 7]
  Prisma --> Adapter[PrismaPg + pg adapter]
  Adapter -->|HYPERDRIVE binding| HD[Cloudflare Hyperdrive]
  HD -->|TLS; PostgreSQL protocol| SB[(Supabase Direct PostgreSQL\nproject marchel-store / Singapore)]
```

Worker tidak seharusnya menerima koneksi database dari browser. Hyperdrive adalah jalur akses database Worker dan mengelola pool koneksi origin yang digunakan lintas invocation. Supabase menjadi database aktif hanya sesudah migrasi, rekonsiliasi data, validasi, persetujuan cutover, dan perubahan production yang disetujui.

### Perbedaan saat ini dan target

| Aspek | Saat ini | Target setelah cutover terpisah |
|---|---|---|
| Database aktif | Neon production | Supabase PostgreSQL project `marchel-store` |
| Production Hyperdrive | ID production mengarah ke Neon | Binding production diganti/ditargetkan ke Hyperdrive Supabase yang disetujui |
| Worker/Express/Prisma | Worker → Express → module-scope handler/Prisma lokal | Worker → Express → Prisma per invocation yang sudah diuji |
| Test path | Hyperdrive test → Supabase Direct | Dipertahankan terpisah untuk regression/preproduction |
| Migration CLI | Production guard masih Neon-only | Config target Supabase terpisah dengan allowlist/guard ketat; belum tersedia |
| Neon | Sumber production/fallback | Tetap utuh sebagai fallback sampai keputusan penghentian terpisah |

## 4. Prisma Lifecycle Decision

Prisma ORM 7 menyatakan client temporer pada Workers/edge dibuat pada setiap request; halaman connection management menyebut `$disconnect()` untuk temporary client dan secara khusus memberi contoh `ctx.waitUntil(prisma.$disconnect())`. Cloudflare Hyperdrive juga menyarankan client dibuat di dalam handler, bukan global scope, karena objek global yang berisi koneksi/pool dapat menjadi stale dan menimbulkan failed queries. Hyperdrive mengelola pool origin bersama dan secara umum membersihkan koneksi edge saat invocation selesai. [Prisma Workers guide](https://www.prisma.io/docs/guides/v7/deployment/cloudflare-workers), [Prisma connection management](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections/connection-management), [Cloudflare lifecycle](https://developers.cloudflare.com/hyperdrive/concepts/connection-lifecycle/)

| Pendekatan | Kesesuaian & pooling | Risiko / dampak | Cleanup & kebutuhan uji |
|---|---|---|---|
| **Module-scope singleton** (pola runtime lokal sekarang) | Prisma/driver pool tertanam dalam objek global isolate. Hyperdrive tetap memiliki pool origin terpisah. | Tidak sesuai rekomendasi Workers/Hyperdrive; dapat mempertahankan state/koneksi client melintasi invocation, stale connection, isolasi concurrency, dan pool per isolate. Batas dampak tidak dapat dihitung tanpa traffic/telemetry. Inisialisasi awal per isolate; reuse berpotensi cepat sesudahnya. | Tidak ada cleanup request atau isolate lifecycle yang eksplisit pada source lokal. Harus diuji pada runtime Worker nyata; bukti 6B tidak membuktikan production singleton aman. |
| **Client baru per invocation** (**rekomendasi**) | Cocok dengan rekomendasi Prisma Workers dan Cloudflare. Hyperdrive mengurangi biaya pembentukan koneksi origin dengan pool bersama. Prisma v7 `pg` adapter memakai pool driver; dokumentasi Prisma menjelaskan default driver adapter berasal dari driver. | Membuat adapter/client tiap invocation menambah inisialisasi; pressure tetap perlu diukur ketika banyak invocation/transaction. Per-request tidak menghapus batas koneksi origin, query duration, atau risiko pool exhaustion. Cold start dan concurrency perlu diukur. | Prisma menyebut `ctx.waitUntil($disconnect())` untuk client temporer; Cloudflare menyebut koneksi edge otomatis dibersihkan dan umumnya tak perlu `client.end()`. Karena adapter yang digunakan `PrismaPg`, pilih satu pola cleanup berdasarkan test resmi proyek yang membuktikan stage cleanup, error response, dan runtime termination; jangan memanggil method pool tambahan yang tidak didukung. |
| **Client per request + pool konfigurasi eksplisit** | Tetap request-scoped; pool/timeout driver dapat ditetapkan eksplisit hanya bila kebutuhan kapasitas/telemetry mendukungnya. | Salah konfigurasi pool per invocation dapat menambah overhead/connection pressure atau timeout. Belum ada data untuk memilih nilai. | Kondisional, bukan rekomendasi awal. Perlu benchmark sequential dan bounded concurrency, error injection non-production, dan pemeriksaan package/API PrismaPg yang benar-benar terpasang. |
| **Node Express singleton** | Sesuai pola proses Node long-running: satu Prisma Client dipakai lintas request dan disconnect saat proses shutdown. | Berlaku hanya untuk Node server, tidak boleh dipakai sebagai bukti bahwa Worker module-scope singleton cocok. | `server.js` sudah melakukan disconnect saat SIGINT/SIGTERM; verifikasi graceful shutdown terpisah bila jalur Node production masih digunakan. |

**Keputusan final:** rekomendasikan satu Prisma Client/PrismaPg per Worker invocation, menggunakan factory yang sama secara konseptual. Jadwalkan cleanup dengan cara yang didukung kombinasi Prisma 7 + PrismaPg + Cloudflare Workers dan pertahankan error handling agar cleanup tidak mengganti response utama. Jangan menerapkan sebelum Phase 6C.2 disetujui. Phase 6B belum membuktikan bahwa singleton adalah root cause error 1101; 9 cleanup tetap NOT VERIFIED.

Prisma v7 `pg` adapter menggunakan connection pool milik driver dan default-nya dapat berbeda dari Prisma v6. Factory saat ini tidak mengatur pool size/timeout eksplisit. Nilai default bukan pengukuran runtime. Tetapkan nilai hanya setelah melihat Hyperdrive metrics, Supabase capacity/limits, transaction concurrency, serta beban test. [Prisma: connection pool](https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections/connection-pool)

## 5. Hyperdrive → Supabase Direct Design

| Field | Rancangan / status |
|---|---|
| Provider / engine | PostgreSQL Supabase — project ref yang diberikan `vxgvcmibusurqojcasul`; project dan region Singapore dilaporkan pada konteks migrasi. |
| Connection method | Supabase Direct, melalui Hyperdrive. Jalur test Hyperdrive → Direct dilaporkan berhasil; belum menjadi jalur production. Supabase menyarankan metode berdasarkan runtime; jalur ini perlu dinilai sebagai gabungan Worker → Hyperdrive → Direct origin, bukan koneksi Worker langsung. |
| Origin hostname | Hostname Supabase Direct yang tepat tidak ditulis di file repository atau laporan yang tersedia; ambil ulang dari database connection details project saat implementasi. **Jangan menurunkan hostname hanya dari project ref.** |
| Port | Metadata test Hyperdrive mencatat 5432. Konfirmasikan endpoint Direct di dashboard sebelum membuat/mengubah target. |
| Database | `postgres` (dilaporkan dari pemeriksaan koneksi test). |
| Username | Role yang digunakan koneksi Hyperdrive test/prod dan hak efektifnya belum direkonsiliasi dalam audit ini. Gunakan role runtime tersendiri dengan hak minimum, bukan kredensial pemilik/admin. |
| TLS | SSL aktif pada pengujian test menurut laporan pengguna. Konfirmasikan TLS pada jalur dan konfigurasi production sebelum cutover. Jangan menonaktifkan TLS. |
| Pooling | Hyperdrive menjadi pooler di depan Direct endpoint. Jangan menambah Supavisor pooler secara otomatis; itu menciptakan lapisan pooling tambahan dan harus diuji bila dipertimbangkan. |
| Origin connection limit | Test dan production metadata masing-masing menunjukkan 20. Ini bukan bukti jumlah koneksi optimal. Pertahankan baseline hanya sementara dalam rancangan; ubah setelah kapasitas Supabase, Hyperdrive metrics, beban dan koneksi lain diketahui. Batas Cloudflare bersifat soft limit dan dapat dilampaui untuk resiliensi. |
| Caching | Test metadata menandai caching disabled. Production metadata menunjukkan `cachingDisabled=false`; makna operasional/cache eligibility dan kebijakan target harus diverifikasi. Untuk cutover awal, rencanakan caching disabled sampai konsistensi query read-after-write dibuktikan. |
| Binding | Binding Worker bernama `HYPERDRIVE`; konfigurasi Supabase test tetap terpisah dari production. Production binding hanya berubah di fase cutover setelah approval terpisah. |
| Secret management | Password hanya melalui Cloudflare Hyperdrive credential management/Dashboard atau API secret path yang aman saat konfigurasi. Jangan masukkan URL/password ke Wrangler source, Git, log, output atau laporan. Nilai live secret tidak dibaca. |

Cloudflare menyatakan Hyperdrive pool dibagi antar invocation dan menganjurkan pemantauan jumlah koneksi terhadap batas database. [Cloudflare pool tuning](https://developers.cloudflare.com/hyperdrive/configuration/tune-connection-pool/). Supabase Direct dapat dibatasi karakteristik jaringan/IP; konektivitas test yang sukses adalah bukti jalur test saja. [Supabase connection methods](https://supabase.com/docs/guides/database/connecting-to-postgres)

## 6. Environment Separation

| Environment | Database target | Jalur koneksi | Config/secret yang terlihat atau dibutuhkan | Migration workflow | Status & guard yang diperlukan |
|---|---|---|---|---|---|
| Local development (Node/Express) | `DEVELOPMENT_DATABASE_URL` (target aktual nilainya tidak diperiksa) | `server.js` → `prisma.js` → PrismaPg | `DEVELOPMENT_DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL`; secret lokal, jangan dicetak | `prisma.config.ts` menggunakan `DEVELOPMENT_DATABASE_URL`; hanya migration pada DB dev yang teridentifikasi dan disetujui | Jalur local terlihat; pemisahan terhadap production harus dites melalui target guard sebelum perintah write |
| Test | Guarded Neon test target pada config test | Node/test config dan/atau Worker test dengan Hyperdrive test Supabase | `TEST_DATABASE_URL`, `TEST_MIGRATION_DATABASE_URL`, `TEST_DATABASE_HOSTNAME`, `NEON_DATABASE_URL`; `HYPERDRIVE` test | Script `prisma:test:*` memakai `prisma.test.config.ts`; guard mengunci test target Neon. Belum ada migration CLI config test Supabase yang ditemukan | Terpisah pada sumber yang diperiksa; jangan pakai test Neon guard untuk Supabase. Tambahkan target Supabase test terisolasi hanya pada fase implementasi yang disetujui |
| Preview/Staging | **Belum diketahui** | Belum ditemukan konfigurasi khusus | Perlu URL API preview dan Worker binding Hyperdrive staging terpisah, serta secrets khusus | Config migration terisolasi dan disetujui; tidak boleh mewarisi DB production tanpa sengaja | NOT VERIFIED. Buat env/resource terpisah sebelum validasi staging; verifikasi binding efektif, bukan hanya nama environment |
| Production saat ini | Neon production | Browser → API Worker → Express → PrismaPg → Hyperdrive production → Neon | `HYPERDRIVE`, `JWT_SECRET`, `FRONTEND_URL`, `NODE_ENV` metadata; values tidak dibaca | `prisma.production.config.ts` khusus direct Neon migration role/target | Binding Worker/Hyperdrive live terverifikasi pada metadata; exact live Worker source NOT VERIFIED |
| Production target (belum aktif) | Supabase `postgres` | Browser → API Worker → Express → request-scoped PrismaPg → Hyperdrive production Supabase → Direct PostgreSQL | Binding Hyperdrive yang ditargetkan ulang/diganti, JWT/CORS tetap sama kecuali bukti kebutuhan; database password di secret management | Config migration Supabase terpisah dengan strict allowlist project/host/database/role; tidak memakai guard Neon lama | Rancangan saja. Tidak ada binding atau config production Supabase yang diverifikasi/diubah |

### Diagram pemisahan environment

```mermaid
flowchart TB
  subgraph Local[Local Development]
    FE1[React/Vite local] --> API1[Node + Express]
    API1 --> P1[PrismaPg]
    P1 --> DEV[(Development DB)]
  end
  subgraph Test[Test / Non-production]
    FE2[Test client or direct GET] --> WT[Isolated test Worker]
    WT --> PT[PrismaPg per invocation]
    PT --> HT[Dedicated test Hyperdrive]
    HT --> ST[(Supabase Direct test target)]
  end
  subgraph Preview[Preview / Staging - not verified]
    FP[Preview frontend] -. API URL .-> WP[Staging Worker]
    WP -. separate binding required .-> HP[Staging Hyperdrive]
    HP -. isolated DB required .-> DP[(Staging DB)]
  end
  subgraph Prod[Production current; preserve until approval]
    FE3[React/Vite production] -->|HTTPS API| WPROD[Production Worker]
    WPROD -->|HYPERDRIVE| HPROD[Production Hyperdrive]
    HPROD --> NEON[(Neon production now)]
  end
```

`DATABASE_URL` muncul dalam guard test jika disetel untuk mencegah target test menyamai production; tidak digunakan sebagai konfigurasi runtime utama yang ditemukan. Jangan mengandalkan nama env saja untuk membuktikan target. Pada setiap deploy/test, periksa binding efektif dan identitas database secara read-only.

## 7. Migration Strategy

Tidak ada backup, restore, sinkronisasi atau operasi tulis dalam fase ini. Urutan di bawah merupakan rencana; setiap perubahan database memerlukan approval operasional sesuai gerbang fase.

1. **Pre-migration verification** — verifikasi source Neon dan target Supabase melalui identitas host/database/role/versi; inventarisasi schema, role grants, constraints, extensions, objek Supabase internal, migrations, dan koneksi efektif. Ambil baseline counts dan fingerprint data yang aman tanpa menampilkan data sensitif.
2. **Final source backup** — setelah ada persetujuan backup, ambil custom logical backup dari Neon dengan tool yang kompatibel; simpan lokal terenkripsi/ACL terbatas di luar repo; checksum dan `pg_restore --list`; restore rehearsal sebelum menulis target. Backup 1 Desember tidak dianggap memuat perubahan sesudahnya.
3. **Data reconciliation/synchronization** — bandingkan isi aktual sumber dan Supabase menurut primary key serta kolom bisnis yang disepakati; counts saja tidak cukup. Identifikasi insert/update/delete sejak backup. Pilih delta sync atau window freeze + final export/import berdasarkan data aktual; jangan overwrite konflik otomatis. Lindungi password hashes dan data order.
4. **Schema/history validation** — schema harus cocok dengan migration source yang diaudit; cek dua enum, sembilan tabel termasuk `_prisma_migrations`, defaults, indexes, PK/FK/unique constraints, dan riwayat lima migration/checksum. Jangan menjalankan migration historis secara buta ke schema yang sudah direstore. Verifikasi migration status menggunakan config target yang benar-benar mengarah ke Supabase sebelum perintah apa pun.
5. **Referential/data checks** — validasi jumlah dan fingerprint per tabel, orphan/FK checks, unique collisions, Decimal/DateTime/JSON, status enum, `User.role`, password hash count/existence (tanpa nilai), product/category relasi, order/order-item, bank transfer snapshot. Pastikan schema internal Supabase tetap utuh.
6. **Application compatibility** — non-production Worker/Hyperdrive Supabase saja. Jalankan read tests, lalu write-flow hanya pada fixture/test DB yang terisolasi dan dengan approval. Cover login/logout, catalog, category, cart, checkout transaction, order history, admin actions dan cookies/API contract.
7. **Cutover readiness** — final backup, final reconciliation, load/concurrency test, least-privilege runtime role, deployment parity, monitoring, rollback runbook, owner/on-call readiness, dan kriteria stop harus lulus.
8. **Controlled cutover** — jendela perubahan yang disetujui: hentikan/mode maintenance write aplikasi, pastikan tak ada transaksi in-flight, final sync, validasi Supabase, ubah hanya Hyperdrive production target/binding sesuai mekanisme pengelolaan yang disetujui, deploy/activate secara terkontrol, lakukan smoke test yang disetujui, kemudian buka traffic/write.
9. **Monitoring** — pantau error API/Worker, latency, HTTP 5xx, auth, transaksi checkout, connection saturation, database CPU/connection limits, constraint errors, dan data correctness; window dan threshold harus disepakati sebelum cutover.
10. **Rollback** — jangan menganggap routing kembali ke Neon cukup. Jika Supabase menerima write baru, hentikan write/traffic terlebih dahulu, ambil snapshot/backup Supabase, rekonsiliasi delta sejak cutover dan tentukan arah pemulihan sebelum mengalihkan kembali. Jika data tidak dapat direkonsiliasi dengan aman, pertahankan Supabase sebagai sumber write sementara dan lakukan forward-fix; jangan membuat dua database writable aktif tanpa strategi konsistensi. Neon tetap tidak dihapus dan tidak dimutasi sebagai fallback.

### Diagram migrasi dan cutover

```mermaid
flowchart LR
  N[(Neon production)] -->|final backup; approval| B[Encrypted local archive + checksum]
  B --> R[PostgreSQL 17 rehearsal]
  R -->|schema/data validation| PLAN[Reconcile delta and approve]
  N -->|read-only compare / approved final delta| S[(Supabase target)]
  PLAN --> S
  S --> VAL[Validate schema, history, counts, fingerprints, relations]
  VAL --> READY{All gates pass?}
  READY -->|No| STOP[Stop; Neon remains production]
  READY -->|Yes + explicit cutover approval| FREEZE[Freeze app writes and drain requests]
  FREEZE --> FINALSYNC[Final sync and verify]
  FINALSYNC --> ROUTE[Approved Hyperdrive production retarget / deploy]
  ROUTE --> MON[Production monitoring]
  MON -->|issue + freeze writes + reconcile delta| ROLLBACK[Controlled rollback decision]
  MON -->|stable window + separate approval| KEEP[Keep Neon fallback until retirement approval]
```

## 8. Mermaid Architecture Diagrams

### 8.1 Current Architecture

```mermaid
flowchart LR
  Browser[React + Vite] -->|VITE_API_URL| Worker[Cloudflare Worker]
  Worker --> Express[Express app]
  Express --> Prisma[Prisma Client; module-scope in local runtime]
  Prisma --> Pg[PrismaPg + pg]
  Pg -->|HYPERDRIVE| HD[Production Hyperdrive]
  HD --> Neon[(Neon production)]
  TestWorker[Phase 6B test Worker] --> TestPrisma[Prisma test implementation]
  TestPrisma --> TestHD[Dedicated test Hyperdrive]
  TestHD --> Supabase[(Supabase Direct target)]
```

The production diagram reflects live binding/Hyperdrive metadata and local source pattern separately; it does **not** claim deployed code is identical to local source.

### 8.2 Target Architecture

```mermaid
flowchart LR
  Browser[React + Vite] -->|HTTPS API; cookies| Worker[Cloudflare Worker]
  Worker --> Express[Existing Express app]
  Express -->|same app per invocation| Factory[Prisma Client + PrismaPg per invocation]
  Factory -->|HYPERDRIVE binding| HD[Production Hyperdrive]
  HD -->|TLS; pooled origin connections| SB[(Supabase Direct PostgreSQL)]
  HD -. rollback only after write freeze and reconciliation .-> Neon[(Neon retained fallback)]
```

## 9. Implementation File Impact Analysis

Tidak ada file yang diubah pada fase ini. Daftar berikut adalah kandidat untuk **fase implementasi yang disetujui**; tidak semua pasti perlu berubah.

| Path | Fungsi saat ini | Perubahan potensial / alasan | Risiko | Prioritas | Wajib? |
|---|---|---|---|---|---|
| `backend/src/worker-runtime.mjs` | Membuat Express handler dan cache promise/Prisma pada scope modul | Ubah lifecycle ke invocation-scoped, jalankan cleanup/error path sesuai keputusan; pertahankan routing/app contract | Tinggi: regression Worker, cleanup dan concurrency | P0 | Wajib jika runtime deployed sama dan keputusan lifecycle disetujui |
| `backend/src/worker-entry.mjs` | Entry ESM yang mengekspor runtime | Kemungkinan tidak berubah; verifikasi deployment/entry parity | Salah entry dapat menjalankan jalur lain | P0 | Kondisional |
| `backend/src/worker.js` | Entry alternatif CJS dengan lifecycle singleton | Tentukan apakah masih dipakai; jika bukan entry aktif, dokumentasikan drift; jangan hapus tanpa approval | Konfigurasi deployment dapat berubah tanpa sadar | P1 | Kondisional |
| `backend/src/prismaClient.js` | Factory PrismaPg dengan string dan default driver pool | Mungkin perlu pilihan pool/timeouts terbatas setelah test/telemetry; jangan tambah parameter spekulatif | Pool berlebih atau timeout terlalu agresif | P1 | Kondisional |
| `backend/src/app.js` | Menerima Prisma dan memasang routes/CORS/health | Kemungkinan tidak perlu perubahan; pastikan app instance sesuai lifecycle dan error behavior | App recreated per request menambah overhead; app/shared object harus stateless | P1 | Kondisional |
| `backend/src/server.js`, `backend/src/prisma.js` | Node Express local path dan singleton Prisma | Pertahankan untuk local Node; hanya ubah bila deployment Node production terbukti aktif | Merusak development atau jalur Node | P2 | Tidak diketahui/kondisional |
| `backend/prisma/schema.prisma` | Schema Prisma PostgreSQL dan model | Tidak ada alasan schema change yang terbukti. Hanya berubah jika perbedaan aktual ditemukan dan disetujui | Data/schema drift | P0 | Tidak saat ini |
| `backend/prisma.config.ts` | Prisma CLI memakai development URL | Pertahankan local; tambah config terpisah untuk target hanya jika workflow migration disetujui | Salah target CLI | P0 | Config target Supabase perlu ada sebelum migration CLI, bentuknya kondisional |
| `backend/prisma.production.config.ts` | Guard production migration khusus Neon | Perlu desain Supabase-specific target guard; jangan sekadar melemahkan/menimpa guard Neon | Migration salah target / role privilege berlebih | P0 | Ya sebelum schema migration target melalui CLI |
| `backend/prisma.test.config.ts`, `backend/prisma-test-target.cjs` | Guard migration test ke Neon test | Tetap melindungi test; bila perlu tambah jalur Supabase isolated terpisah dan allowlist | Test salah mengakses production | P0 | Kondisional |
| `backend/wrangler.jsonc` | Production Worker/HYPERDRIVE binding | Perubahan binding/ID hanya pada cutover approval; jangan ubah di persiapan kode | Cutover tak sengaja | P0 pada cutover | Ya hanya untuk cutover bila config-as-code dipakai |
| `backend/wrangler.phase6b*.jsonc` | Konfigurasi Worker test | Dipertahankan; mungkin digunakan untuk regression harness, bukan production | Binding salah atau test menulis target | P1 | Kondisional |
| `backend/.env.example` | Menyebut env variable development/test | Dokumentasikan variabel baru tanpa nilai rahasia hanya jika config baru disetujui | Kebingungan target atau secret bocor | P1 | Kondisional |
| Secret Cloudflare/Hyperdrive (resource, bukan file) | Menyimpan credential live | Rotasi/penggantian target melalui mekanisme resmi dan approval cutover | Exposure/downtime saat credential salah | P0 cutover | Ya pada cutover, bukan sekarang |
| `src/services/api.js` | Axios base URL dari `VITE_API_URL` | Kemungkinan tidak perlu perubahan jika domain API tetap; hanya verifikasi build env/credentials cookies | Frontend menuju API yang salah/CORS/cookie gagal | P1 | Verifikasi wajib; edit kondisional |
| `vite.config.js` | Memvalidasi `VITE_API_URL` pada production build | Tidak ada database URL di sini; mungkin tidak berubah | Build API target salah | P1 | Edit tidak diindikasikan |
| `backend/scripts/migrate-local-to-neon.js` | Migrasi tambahan lokal → Neon, tabel/kolom subset | Jangan gunakan untuk target. Jika kelak ingin reusable data tool, redesign terpisah dengan review idempotensi/semua kolom | Data hilang/terlewat/duplikasi | P0 sebagai larangan penggunaan | Tidak perlu diubah untuk target ini |
| `package.json` / lockfile backend | Prisma, adapter, pg, scripts | Jangan update dependencies tanpa temuan kompatibilitas dan approval | Perubahan runtime/dependency | P2 | Tidak diindikasikan |
| CI/deployment docs/config | Belum terbukti seluruh workflow aktif | Audit metode deployment aktual dan pastikan preview/prod secrets/bindings terpisah | Salah deploy target / environment inheritance | P0 | Perlu diidentifikasi sebelum cutover; file belum diketahui |
| `README.md` / migration runbook baru | Dokumen pengguna | Perbarui runbook setelah keputusan disahkan; jangan dokumentasikan secret | Prosedur tidak dapat direproduksi | P2 | Kondisional |

Frontend, API contract, JWT dan business logic tidak perlu diubah hanya untuk mengganti database jika API Worker dan konfigurasi CORS tetap sama.

## 10. Risk Register

Skala kemungkinan: Rendah / Sedang / Tinggi. Risiko adalah analisis dari bukti yang ada, bukan klaim bahwa insiden sudah terjadi.

| ID | Risiko | Dampak | Kemungkinan | Tingkat | Mitigasi | Bukti yang masih diperlukan |
|---|---|---:|---:|---:|---|---|
| R1 | Source production berbeda dari `worker-runtime.mjs` lokal/untracked | Tinggi | Sedang | **Kritis** | Ekspor/identifikasi artifact deployed dan cocokkan hash/commit/config sebelum rencana implementasi | Exact deployed source/version dan commit provenance |
| R2 | Global Worker handler/Prisma singleton tidak cocok dengan model invocation/Hyperdrive | Tinggi | Sedang | **Tinggi** | Terapkan request-scoped lifecycle hanya setelah isolated validation; jangan menganggapnya root cause 1101 | Production parity, repeated/error-path cleanup dan concurrency test |
| R3 | Cleanup per-request tidak seluruhnya terbukti | Sedang-tinggi | Sedang | **Tinggi** | Diagnostic ID per invocation; korelasikan started/succeeded/failed; verifikasi Prisma `$disconnect`/adapter disposal di runtime | 9 event cleanup lama masih NOT VERIFIED; event tambahan berikutnya sesuai approval |
| R4 | Perbedaan data sejak backup 1 Desember | Sangat tinggi | Sedang-tinggi | **Kritis** | Read-only reconciliation; final backup; write freeze + delta sync sebelum cutover | Record/fingerprint/changes sejak backup, tidak cukup hanya row counts |
| R5 | Pooling berlapis atau pool capacity tidak cocok | Tinggi | Sedang | **Tinggi** | Hyperdrive sebagai pool origin utama; ukuran berdasarkan metrics dan batas Supabase; ukur transactions dan peak concurrency | Supabase connection capacity, Hyperdrive analytics, PrismaPg behavior/load |
| R6 | Kredensial/role runtime Supabase memiliki akses berlebih atau salah target | Sangat tinggi | Sedang | **Kritis** | Least privilege per matrix aplikasi; role runtime terpisah dari owner/migration role; secret store | Grants efektif/role flags/runtime credentials dan RLS impact |
| R7 | Production routing atau Wrangler environment mengikat Hyperdrive salah | Sangat tinggi | Rendah-sedang | **Kritis** | Review effective binding/preview inheritance; explicit environment separation; pre/post identity check | Deployment system config, routes, env bindings and approvals |
| R8 | Checkout/auth/admin gagal akibat perbedaan transaksi/constraint/role | Tinggi | Sedang | **Tinggi** | Non-production end-to-end compatibility dan test fixture; cek transactions/serializable behavior | Feature tests terhadap Supabase; tidak dilakukan pada Phase 6B |
| R9 | Prisma migration CLI tetap guard Neon; migration target baru salah arah | Tinggi | Sedang | **Tinggi** | Config khusus Supabase allowlist dan credential role terbatas; dry preflight target tanpa write | Implementasi config dan validasi target sebelum migration |
| R10 | Rollback routing ke Neon kehilangan write yang sudah diterima Supabase | Sangat tinggi | Sedang | **Kritis** | Freeze writes, drain in-flight, backup Supabase, reconcile delta/forward-fix sebelum routing balik | Runbook, RPO/RTO, prosedur write freeze dan rekonsiliasi |
| R11 | Konfigurasi test/preview dapat mengakses production | Sangat tinggi | Rendah-sedang | **Tinggi** | Credential terpisah, target allowlist, binding audit efektif, test guard tidak memakai env production | Preview environment dan CI secret/binding map |
| R12 | Hyperdrive caching behavior tak sesuai kebutuhan konsistensi | Sedang | Rendah-sedang | **Sedang** | Nonaktifkan caching untuk target cutover awal sampai semantics dan eligible queries dikonfirmasi | Arti setting production `cachingDisabled=false`, cache metrics/queries |
| R13 | Deploy/API behavior, CORS/cookies atau health endpoint gagal pasca target | Tinggi | Sedang | **Tinggi** | Smoke test API/auth dan monitoring; rollback window dan criteria | Domain, Worker artifact, frontend build env/cookie behavior |

## 11. Phase 6C Implementation Roadmap

| Fase | Tujuan & pekerjaan | Resource/file terdampak | Validasi & acceptance criteria | Risiko/approval gate |
|---|---|---|---|---|
| **6C.2 Persiapan kode** | Cocokkan deployed source; implementasi minimal lifecycle request-scoped dan diagnostics yang aman; buat guard migration target terpisah hanya jika perlu | Worker runtime/entry, Prisma factory, config/guard, tests/docs | Build/test lokal; no secrets; review diff; test tidak mengarah ke prod | **Approval source/config wajib** sebelum edit; jangan deploy |
| **6C.3 Non-production validation** | Deploy Worker test terpisah bila disetujui; gunakan Hyperdrive test Supabase; repeated, lifecycle cleanup dan bounded concurrency read-only dahulu | Test Worker, Wrangler test config, test Hyperdrive | Database identity/TLS; diagnostics ID lengkap; cleanup/error paths; concurrency stabil; tidak ada data writes | Approval test deployment/resource; stop saat 5xx/hang/identity mismatch |
| **6C.4 Application compatibility** | Uji auth, catalog/category, cart, checkout/orders dan admin dengan test data terisolasi; fokus kontrak API dan transaksi | API test/harness; hanya bila perlu kode test | Seluruh alur lolos, constraints/enum, cookies/CORS; fixture terisolasi dan cleanup aman | Write tests memerlukan DB test dan approval terpisah; tidak pakai production |
| **6C.5 Data reconciliation** | Bandingkan Neon vs Supabase, temukan changes setelah backup, desain delta/final sync, final backup | Runbook/tools terpisah jika disetujui; kedua DB | Identitas, counts, row-level fingerprints/PK reconciliation, relations dan migration history cocok | Operasi backup/sync/write approval; konflik data = STOP |
| **6C.6 Production readiness** | Verifikasi artifact, role grants, environment, capacity/observability, incident/rollback runbook, final backup | Deployment docs, runtime config, Cloudflare metadata (read) | Checklist GO/CONDITIONAL/NO-GO; zero critical blockers; semua operator memahami stop/rollback | Tidak ada cutover; approval terpisah untuk persiapan production changes |
| **6C.7 Controlled cutover** | Maintenance/write freeze; final delta sync; retarget Hyperdrive production/secret; deploy sesuai deployment path; validate dan buka kembali traffic | Hyperdrive production, Worker production, Supabase data | Identity menunjuk Supabase; health, auth, katalog, transaksi disetujui; metrics sehat | **Persetujuan eksplisit cutover wajib**; destructive risk/scope gate tetap berlaku |
| **6C.8 Post-cutover monitoring** | Pantau error, latency, connections, data integrity; pertahankan Neon fallback; rekonsiliasi setiap write bila rollback | Cloudflare/Supabase monitoring; runbook | Window stabil yang disetujui, tidak ada data divergence atau critical errors | Persetujuan terpisah sebelum penghentian Neon/resource |

## 12. Approval Gates

1. **Sekarang:** Phase 6C.1 menghasilkan rancangan saja. Tidak mengizinkan edit source atau konfigurasi.
2. **Sebelum 6C.2:** persetujuan eksplisit untuk file dan perubahan lifecycle/config yang akan dilakukan; persetujuan tersebut tidak mengizinkan deploy atau DB writes.
3. **Sebelum 6C.3/6C.4:** persetujuan target non-production, metode deploy/test dan apakah test write diperbolehkan.
4. **Sebelum backup/reconciliation/sync:** persetujuan eksplisit untuk operasi database dan lokasi backup.
5. **Sebelum migration atau target writes:** persetujuan untuk rencana migrasi, target Supabase, schema/data operations, serta restore/rollback plan.
6. **Sebelum cutover:** persetujuan eksplisit terpisah untuk mengubah Hyperdrive production, deployment/routing, write freeze, dan waktu cutover.
7. **Sebelum retirement Neon:** persetujuan eksplisit setelah stabilitas dan data reconciliation terbukti.

## 13. Open Questions and Unverified Findings

- Apakah source/artifact Worker live identik dengan `worker-runtime.mjs` lokal dan commit apa yang berjalan?
- Siapa yang mengelola deployment production (Dashboard, Wrangler, CI/build), serta bagaimana environment/preview vars diwariskan?
- Apa hostname Direct Supabase yang tepat, runtime DB user, grants efektif, dan batas koneksi project saat ini? Secret tidak perlu dibagikan; verifikasi dilakukan lewat mekanisme aman.
- Apakah `PrismaPg`/`pg` runtime di Workers memiliki disposal semantics yang sesuai dengan `ctx.waitUntil($disconnect())`; apa urutan cleanup/error yang tercatat di seluruh request?
- Apa hasil bounded concurrency test terhadap Hyperdrive test, pool wait/timeout dan transaction behavior?
- Apakah semua perubahan Neon sesudah backup sudah diketahui dan dapat dipindahkan tanpa overwrite konflik?
- Apakah target Supabase grants/RLS cocok dengan pola Prisma backend? RLS bukan diasumsikan aktif atau nonaktif dari restore saja.
- Apa metode dan batas monitoring/alert serta nilai RTO/RPO dan rollback window yang diterima?
- Apakah Vercel config atau Node/Express jalur lain masih digunakan untuk production? Audit ini memastikan jalur Worker dari konteks sebelumnya, tetapi tidak membuktikan tidak ada traffic alternatif.
- Apa arti operasional metadata `cachingDisabled=false` pada Hyperdrive production dan apakah konfigurasi itu disengaja?

## 14. Final Recommendation

**Rekomendasi status:** **CONDITIONAL GO untuk tahapan persiapan/test non-production setelah approval; NO-GO untuk production cutover saat ini.**

Prioritas berikut: (1) cocokkan artifact Worker live, (2) rancang/implementasikan lifecycle per invocation secara minimal setelah approval, (3) validasi cleanup dan bounded concurrency pada Hyperdrive test, (4) rekonsiliasi data Neon setelah 1 Desember, lalu (5) validasi aplikasi dan migration/rollback workflow. Jangan retarget Hyperdrive production sebelum seluruh prasyarat dan gate cutover lulus.

Neon tetap database production dan fallback. Supabase tetap target. Phase 6C.2 belum dimulai dan tidak ada resource/data yang diubah oleh laporan ini.

## Lampiran — Bukti dan status pekerjaan

- **Repository diperiksa:** status Git dan file relevan pada 2 Desember 2026; working tree berisi banyak modified/untracked files yang dipertahankan.
- **Cloudflare:** metadata binding, Hyperdrive target class, connection limit dan deployment dibaca secara read-only; live source code tidak berhasil diverifikasi.
- **Database:** tidak ada koneksi atau query database yang dijalankan pada Phase 6C.1.
- **Testing:** tidak dijalankan; laporan ini merupakan audit dan perencanaan.
- **Files created:** `PHASE-6C.1-TARGET-ARCHITECTURE-AND-MIGRATION-PLAN.md`.
- **Files modified/deleted:** None.
- **Production Worker/Hyperdrive, Neon, Supabase data, deployment dan secrets:** tidak diubah.

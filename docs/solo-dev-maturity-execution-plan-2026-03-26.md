# Solo Dev Maturity Execution Plan

Tanggal dokumen: `26 Mar 2026`

## Tujuan

Dokumen ini menjadi papan kerja taktis untuk membuat repo ini:

- lebih matang
- lebih cepat dikerjakan
- lebih aman
- lebih rapi secara UI dan UX
- lebih siap untuk testing, delivery, dan scale berikutnya

Dokumen ini tidak mengganti timeline utama. Dokumen ini dipakai sebagai execution plan detail untuk rekomendasi teknis setelah baseline T01 dan batch perbaikan `26 Mar 2026`.

## Cara Pakai

Aturan pakai dokumen ini:

- `Done` = sudah benar-benar ada di repo saat dokumen ini dibuat
- `Next` = prioritas dekat, layak dikerjakan sekarang
- `Later` = penting, tapi tidak perlu dikerjakan sebelum prioritas dekat selesai
- jangan lompat ke `Later` kalau item `Next` yang menjadi fondasi belum beres
- setiap batch kerja harus menutup checklist dan bukti verifikasinya

## Baseline Saat Dokumen Ini Dibuat

### Yang Sudah Ada

- `[Done]` Express app sudah punya `helmet`, `cors`, `compression`, global error handler, dan rate limit dasar.
- `[Done]` Auth sudah punya login, register, access token, refresh token endpoint, remember-me behavior, dan safer login messaging.
- `[Done]` Frontend sudah punya perbaikan transisi halaman ringan, pending-route feedback, dan perbaikan active-state navbar.
- `[Done]` API test dasar dan browser smoke test dasar sudah tersedia.
- `[Done]` Repo sudah punya `husky` dan `commitlint`.
- `[Done]` Repo sudah siap memakai `sqlite`, `postgres`, atau `mysql` dari sisi driver dan env.

### Yang Belum Ada

- `[Done]` Jalur migration database yang benar sekarang sudah ada lewat `umzug`.
- `[Done]` CI baseline sudah ada di `.gitlab-ci.yml`.
- `[Done]` Jalur lint dan format dasar sudah dipasang: script lint resmi, `pre-commit`, `prettier`, dan `lint-staged`.
- `[Done]` Refresh token yang lebih aman via cookie `HttpOnly`.
- `[Done]` Request ID untuk korelasi log per request.
- `[Done]` Error monitoring nyata seperti `Sentry`.
- `[Done]` Baseline tracing opt-in seperti `OpenTelemetry`.
- `[Done]` Shared rate-limit store opt-in untuk deployment multi-instance.
- `[Done]` Guard production sekarang mengunci target database ke `PostgreSQL`.

## Urutan Eksekusi Yang Benar

1. `Dev speed dan quality guardrails`
2. `CI dan performance baseline`
3. `Auth hardening`
4. `Observability`
5. `Database discipline`
6. `Scale readiness`

Kalau urutan ini dibalik, hasilnya jelek:

- tool banyak tapi tidak dipakai
- security setengah jadi
- schema makin berantakan
- debugging tetap lambat

## Wave 1 - Dev Speed dan Quality Guardrails

Tujuan wave ini:

- kerja harian lebih cepat
- diff lebih rapi
- error dasar ketangkap sebelum commit

### Package / Tool

- `eslint`
- `prettier`
- `lint-staged`
- `husky` `pre-commit`

### Status

- `[Done]` `commitlint` sudah ada
- `[Done]` `eslint.config.js` sudah ada sebagai fondasi config
- `[Done]` `eslint` CLI sudah dipasang dan dipakai oleh script repo
- `[Done]` `prettier` sudah dipasang
- `[Done]` `lint-staged` sudah dipasang
- `[Done]` script `npm run lint` sudah ditambahkan
- `[Done]` script `npm run format:check` sudah ditambahkan
- `[Done]` `pre-commit` hook untuk lint/format staged files sudah ditambahkan

### TODO

- `[x]` pasang `eslint`
- `[x]` pasang `prettier`
- `[x]` pasang `lint-staged`
- `[x]` rapikan config lint untuk `src`, `public/js`, `test`, dan `e2e`
- `[x]` buat script lint resmi di `package.json`
- `[x]` buat script format check resmi di `package.json`
- `[x]` sambungkan `lint-staged` ke `husky pre-commit`
- `[x]` verifikasi commit gagal saat ada pelanggaran lint yang nyata

### Definisi Selesai

- `[Done]` `npm run lint` jalan
- `[Done]` `npm run format:check` jalan
- `[Done]` file staged dicek otomatis sebelum commit
- `[Done]` diff harian sudah lebih konsisten lewat lint dan Prettier

## Wave 2 - CI dan Performance Baseline

Tujuan wave ini:

- setiap push otomatis diverifikasi
- SEO, perf, dan UX punya baseline angka
- error regresi lebih cepat terlihat

### Package / Tool

- `GitLab CI`
- `Lighthouse CI`

### Status

- `[Done]` backend test dan Playwright smoke test sudah ada
- `[Done]` `.gitlab-ci.yml` sudah ditambahkan
- `[Done]` baseline Lighthouse untuk landing dan halaman penting sudah ditambahkan
- `[Done]` auto-pipeline GitLab sekarang dimatikan by default agar repo tanpa runner tidak menghasilkan status `pending/stuck`
- `[Next]` butuh 1 run pipeline GitLab manual dengan `RUN_GITLAB_CI=1` sesudah runner benar-benar ada

### TODO

- `[x]` buat `.gitlab-ci.yml`
- `[x]` buat stage minimal untuk `npm test`
- `[x]` buat stage minimal untuk `npm run test:e2e`
- `[x]` pasang `Lighthouse CI`
- `[x]` buat config audit untuk `/`, `/login`, dan `/topup`
- `[x]` tetapkan budget minimum untuk performance, accessibility, best-practices, dan SEO
- `[x]` simpan artefak report CI
- `[x]` dokumentasikan cara baca hasil CI dan budget failure
- `[x]` ubah pipeline ke mode opt-in agar push normal tidak `pending/stuck` tanpa runner
- `[ ]` validasi pipeline GitLab pertama sampai semua job benar-benar jalan di runner

### Definisi Selesai

- `[Done]` setiap push ke branch kerja sudah punya jalur tes otomatis di `.gitlab-ci.yml`
- `[Done]` halaman penting sudah punya budget perf/SEO yang eksplisit
- `[Next]` regresi perf akan benar-benar tervalidasi sesudah run pipeline GitLab manual pertama

## Wave 3 - Auth Hardening

Tujuan wave ini:

- kurangi permukaan serangan auth
- hilangkan ketergantungan refresh token pada browser storage
- rapikan contract session untuk production

### Package / Tool

- `cookie-parser`

### Status

- `[Done]` access token dan refresh token flow sudah ada
- `[Done]` remember-me behavior sudah ada
- `[Done]` `cookie-parser` dan cookie security policy dasar sudah dipakai untuk session refresh
- `[Done]` refresh token sudah dipindahkan ke cookie `HttpOnly`
- `[Done]` endpoint refresh sudah membaca cookie dan menerbitkan cookie baru
- `[Done]` logout server-side sudah membersihkan refresh cookie
- `[Done]` verifikasi browser penuh untuk memastikan restore session lintas reload tetap mulus di runner nyata sudah ditutup pada `3 Apr 2026`

### TODO

- `[x]` pasang `cookie-parser`
- `[x]` pindahkan refresh token ke cookie `HttpOnly`
- `[x]` set `SameSite` yang sesuai untuk mode local dan production
- `[x]` set `Secure` untuk production cookie
- `[x]` revisi endpoint refresh agar membaca cookie, bukan hanya body
- `[x]` sesuaikan frontend session layer agar tidak lagi mengandalkan refresh token di storage
- `[x]` review logout agar cookie ikut dihapus
- `[x]` tambah test API untuk cookie-based refresh flow
- `[x]` tambah smoke test browser untuk restore session sesudah reload

### Definisi Selesai

- `[Done]` refresh token tidak lagi terekspos ke JavaScript biasa
- `[Done]` login tetap enak dipakai
- `[Done]` session restore tetap berjalan sesudah reload browser

## Wave 4 - Observability

Tujuan wave ini:

- bug produksi lebih cepat ketahuan
- error lebih cepat dilacak
- support issue lebih mudah direproduksi

### Package / Tool

- `@sentry/node`

### Status

- `[Done]` logging dasar dan file log lokal sudah ada
- `[Done]` middleware `request ID` sudah ada dan menempel ke header response, log, dan payload error JSON
- `[Done]` request correlation dasar sudah aktif untuk jalur request API dan 404 JSON
- `[Done]` `Sentry` backend sudah terpasang dengan redaksi data sensitif, route-area tagging, dan sampling config dasar
- `[Next]` butuh 1 verifikasi event nyata ke dashboard memakai `SENTRY_DSN` aktif di luar test lokal

### TODO

- `[x]` tambah middleware request ID
- `[x]` pastikan request ID ikut masuk ke log
- `[x]` pastikan response error penting bisa membawa request ID yang aman untuk support
- `[x]` pasang `Sentry` untuk backend Express
- `[x]` kirim uncaught exception dan unhandled rejection ke monitoring
- `[x]` tandai area sensitif seperti auth, top-up, webhook, dan UID verify dengan tag yang konsisten
- `[x]` dokumentasikan env dan aturan sampling
- `[x]` pastikan data sensitif tidak ikut terkirim
- `[ ]` verifikasi kiriman event nyata ke project `Sentry` dengan `DSN` aktif

### Definisi Selesai

- `[Done]` setiap error penting bisa ditelusuri lewat request ID
- `[Next]` exception utama masuk ke dashboard monitoring sesudah verifikasi `DSN` nyata
- `[Done]` debugging insiden tidak lagi hanya mengandalkan log file lokal

## Wave 5 - Database Discipline

Tujuan wave ini:

- schema berubah dengan cara yang terkendali
- pindah ke Postgres nanti tidak chaos
- rollback dan audit schema lebih jelas

### Package / Tool

- `umzug`

### Status

- `[Done]` multi-dialect env sudah ada
- `[Done]` migration framework resmi sekarang sudah ada dengan `umzug`
- `[Done]` development bootstrap utama sekarang memakai migration runner, bukan `sequelize.sync()`
- `[Done]` existing full local schemas bisa diadopsi sekali sebagai baseline migration
- `[Done]` CI path sekarang memverifikasi jalur `migrate:up` dan `migrate:status` sebelum backend test

### TODO

- `[x]` pasang `umzug`
- `[x]` buat folder migration resmi
- `[x]` buat runner migration dan rollback dasar
- `[x]` ubah bootstrap schema development agar tidak bergantung pada `sync()` sebagai jalur utama
- `[x]` tulis migration awal untuk schema current baseline
- `[x]` dokumentasikan aturan: perubahan model harus diikuti migration
- `[x]` tambahkan jalur CI untuk memastikan migration bisa dijalankan
- `[x]` siapkan checklist pindah dari SQLite lokal ke Postgres

### Definisi Selesai

- `[Done]` schema bisa dibangun lewat migration
- `[Done]` perubahan model lebih disiplin
- `[Done]` path ke Postgres jadi lebih aman

### Checklist Pindah SQLite Lokal ke Postgres

- pakai migration yang sama untuk bootstrap schema target baru
- pastikan `DATABASE_URL` atau `DB_*` sudah mengarah ke instance Postgres
- jalankan `npm run migrate:up` pada database Postgres kosong
- verifikasi enum, foreign key, dan index baseline selesai tanpa error
- baru setelah itu seed atau import data yang memang masih dibutuhkan
- jangan migrasikan file `database.sqlite` lama secara mentah; perlakukan data test lokal sebagai disposable

## Wave 6 - Scale Readiness

Tujuan wave ini:

- repo siap naik kelas tanpa bongkar total
- flow production tidak mentok saat traffic atau instance bertambah

### Package / Tool

- `OpenTelemetry`
- Redis-backed rate-limit store
- `PostgreSQL`

### Status

- `[Done]` baseline `OpenTelemetry` opt-in sekarang sudah ada
- `[Done]` Redis-backed rate-limit store opt-in sekarang sudah ada
- `[Done]` target production database sekarang dipaksa ke `PostgreSQL`
- `[Done]` endpoint `/ready` sekarang memeriksa config, database, migration, monitoring, tracing, dan limiter mode
- `[Next]` masih butuh verifikasi collector OTLP nyata dan instance Redis nyata bila deployment multi-instance benar-benar dipakai

### TODO

- `[x]` evaluasi `OpenTelemetry` setelah Sentry dan request ID stabil
- `[x]` evaluasi shared store untuk rate limit bila deployment pindah ke multi-instance
- `[x]` pindahkan target production database ke `PostgreSQL`
- `[x]` tambah health/readiness check yang lebih ketat saat deployment mulai kompleks
- `[ ]` verifikasi ekspor trace ke collector OTLP nyata
- `[ ]` verifikasi limiter Redis pada deployment multi-instance nyata

### Definisi Selesai

- `[Done]` observability dasar sekarang lebih lengkap
- `[Done]` limiter tidak lagi terkunci hanya ke memory satu process
- `[Done]` production database tidak lagi boleh mengandalkan SQLite
- `[Next]` verifikasi integrasi external collector dan Redis tinggal dilakukan saat infra nyata siap

## UI, UX, dan Design Cleanup Track

Track ini jalan beriringan, tapi tidak boleh mengalahkan fondasi security dan delivery.

### Yang Sudah Ada

- `[Done]` transisi halaman dasar sudah lebih halus
- `[Done]` navbar state sudah jauh lebih rapi
- `[Done]` login feedback sudah lebih aman

### Yang Masih Perlu

- `[Next]` satukan design token dasar: color, spacing, radius, shadow, z-index, type scale
- `[Next]` satukan gaya komponen dasar: button, input, card, banner, empty state, error state
- `[Next]` audit ukuran gambar landing dan font loading
- `[Next]` buat budget visual agar motion tidak jadi berat

### TODO

- `[ ]` buat token CSS global yang lebih eksplisit
- `[ ]` audit asset hero dan gambar besar
- `[ ]` audit font eksternal dan fallback
- `[ ]` samakan pola form state: idle, focus, error, disabled, success
- `[ ]` samakan pola feedback async: loading, success, retry, failure
- `[ ]` audit mobile navbar dan sticky header di device sempit

## Security Checklist Tambahan

- `[Done]` bcrypt, JWT, helmet, rate limit, dan input validation baseline sudah ada
- `[Next]` audit cookie/session policy
- `[Next]` audit `/api-docs` gating untuk production
- `[Next]` audit error response agar tidak bocor context sensitif
- `[Later]` audit idempotency dan duplicate event protection pada webhook live flow
- `[Later]` audit grant/game backend signature dan replay protection saat integrasi real aktif

## Verification Matrix

Setelah setiap wave selesai, jalankan verifikasi minimum:

- `Backend`: `npm test`
- `Browser`: `npm run test:e2e:dev`
- `Manual auth`: login, logout, remember-me, restore session, refresh flow
- `Manual UI`: navbar, loading feedback, mobile layout, hash navigation
- `Manual docs`: changelog, workflow docs, dan execution doc tetap sinkron

## Master Checklist

### Harus Dikerjakan Dulu

- `[x]` Wave 1 selesai
- `[x]` Wave 2 selesai
- `[x]` Wave 3 selesai
- `[x]` Wave 4 selesai
- `[x]` Wave 5 selesai

### Boleh Menyusul

- `[x]` Wave 6 selesai
- `[ ]` UI and design cleanup track selesai penuh

## Rekomendasi Eksekusi Mingguan

### Batch 1

- Wave 1
- Wave 2

### Batch 2

- Wave 3
- Wave 4

### Batch 3

- Wave 5
- UI/UX cleanup track

## Kesimpulan

Kalau dikerjakan bertahap, urutan paling benar adalah:

- rapikan guardrails kerja harian
- otomatisasi test dan perf baseline
- harden auth/session
- tambah observability
- disiplinkan database
- baru pikirkan scale

Kalau urutan ini dipatuhi, repo akan naik kualitas tanpa berubah jadi berat, ribet, atau kehilangan fokus solo-dev.

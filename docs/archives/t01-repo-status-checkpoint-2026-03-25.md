# T01 Repo Status Checkpoint

Tanggal checkpoint: `25 Mar 2026`

Dokumen ini dipakai untuk membantu review cepat setelah penutupan `T01`, terutama untuk membedakan:

- apa yang sudah selesai sesuai scope `T01`
- apa yang sudah ada di repo tetapi masih foundation atau stub
- apa yang masih belum dikerjakan atau belum final

## Status Singkat

Posisi saat checkpoint ini dibuat:

- blok timeline `T01` sudah selesai sebagai task `Review/Plan`
- repo sudah punya sebagian implementasi teknis yang melampaui keputusan dokumen `T01`
- integrasi production ke game backend real dan kesiapan live payment masih belum selesai

## Sudah Selesai Untuk T01

Hal-hal yang sudah dianggap selesai untuk scope `T01`:

- scope MVP Phase 1, batas fitur masuk atau keluar, dan posisi produk sudah dikunci di [docs/t01-scope-freeze-auth-uid-decisions-2026-03-15.md](./t01-scope-freeze-auth-uid-decisions-2026-03-15.md)
- model login final `web login + UID challenge verification` sudah dipilih di [docs/t01-scope-freeze-auth-uid-decisions-2026-03-15.md](./t01-scope-freeze-auth-uid-decisions-2026-03-15.md)
- sitemap portal, dependency map antar modul inti, order lifecycle final, boundary API minimum, dan blocker awal sudah ditutup di [docs/t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md](./t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md)
- timeline utama dan CSV harian untuk tanggal `14 Mar 2026`, `15 Mar 2026`, `16 Mar 2026`, dan `25 Mar 2026` sudah ditandai `Completed` di [docs/global-topup-project-timeline-2026.md](./global-topup-project-timeline-2026.md) dan [docs/global-topup-project-timeline-2026.csv](./global-topup-project-timeline-2026.csv)

## Sudah Ada Di Repo Tetapi Masih Foundation

Item berikut sudah ada di repo dan bisa dipakai sebagai baseline, tetapi belum berarti seluruh task makro berikutnya otomatis selesai:

- auth web dasar sudah ada: register, login, JWT, wallet awal, dan audit log dasar di [src/controllers/authController.js](../src/controllers/authController.js) dan [src/utils/auth.js](../src/utils/auth.js)
- link dan verify `game UID` berbasis challenge stub sudah ada di [src/controllers/userController.js](../src/controllers/userController.js) dan [src/services/gameUidService.js](../src/services/gameUidService.js)
- create-order top-up sudah dikunci ke user yang punya `game UID` verified di [src/controllers/topupController.js](../src/controllers/topupController.js)
- settlement sudah mengenal state `pending`, `paid`, `granting`, `success`, `failed`, `cancelled`, `expired`, dan `needs_manual_review` di [src/services/topupSettlementService.js](../src/services/topupSettlementService.js) dan [src/models/TopupTransaction.js](../src/models/TopupTransaction.js)
- webhook verification Airwallex sudah ada di [src/services/airwallexService.js](../src/services/airwallexService.js)
- adapter grant game backend saat ini masih stub server-side di [src/services/gameBackendService.js](../src/services/gameBackendService.js)
- API docs Swagger sudah tersedia lewat [src/config/openapi.js](../src/config/openapi.js)
- smoke test browser dan API test dasar sudah ada di [e2e/smoke.spec.js](../e2e/smoke.spec.js) dan [test/api.test.js](../test/api.test.js)

## Belum Dikerjakan Atau Belum Final

Hal-hal berikut masih dianggap pending atau transisi walau fondasinya sebagian sudah ada:

- game backend real untuk verify UID, player summary, submit grant, dan acknowledgment final belum terhubung; repo masih memakai stub
- Airwallex live readiness belum final; credential live, callback live, dan readiness dependency provider masih masuk task berikutnya
- source of truth katalog, pricing matrix, dan currency rule production belum ditutup sebagai task `T03`
- legal page seperti `Help`, `Privacy`, `Terms`, dan `Refund` belum dianggap selesai sebagai surface publik final
- compliance, market scope, dan blocker operasional non-teknis masih masuk task `T02`
- auth hardening production masih belum final penuh; repo baru punya baseline, belum seluruh pass final seperti session policy production-grade
- observability production, shared rate limit store, dan database server production masih belum final
- API docs masih tersedia terbuka di `/api-docs`; gating khusus production belum ditutup

## Cara Membaca Timeline Setelah Checkpoint Ini

- `T01` boleh dianggap selesai karena tujuan `Review/Plan`-nya sudah tertutup
- keberadaan kode foundation di repo tidak otomatis mengubah `T02`, `T03`, `T04`, `T05`, atau task berikutnya menjadi selesai
- task setelah `T01` tetap perlu dibaca berdasarkan definisi makro di timeline utama, bukan hanya karena sebagian baseline teknisnya sudah muncul lebih awal

## Rekomendasi Lanjutan

Urutan baca dan eksekusi setelah checkpoint ini:

- lanjut ke `T02` untuk compliance, policy, market scope, dan blocker list operasional
- lanjut ke `T03` untuk catalog, pricing, currency, dan model source of truth order
- setelah itu baru pastikan hardening auth, UID linking real, dan dependency readiness dibaca sebagai task implementasi penuh

## Checklist Test Manual Di Web

Checklist ini dibuat supaya review hasil kerja bisa dicek langsung dari browser, lalu dokumen ini bisa diperbarui manual setelah testing.

## Hasil Test Manual 25 Mar 2026

Hasil yang sudah benar-benar diuji manual pada `25 Mar 2026`:

- register akun baru via API berhasil
- login via API berhasil
- link `game UID` berhasil
- verify `game UID` via challenge stub berhasil
- create order top-up berhasil
- simulasi pembayaran sukses di mode development berhasil
- history transaksi berhasil menampilkan status `success`, `payment_state`, dan `grant_status`
- katalog produk API berhasil tampil
- negative test `product_id` salah berhasil ditolak
- negative test tanpa token berhasil ditolak
- negative test `challenge_token` salah berhasil ditolak
- skenario `manual review` berhasil menghasilkan status `needs_manual_review`

Catatan environment saat testing:

- dari environment Postman user saat ini, request manual lebih stabil memakai `http://127.0.0.1` tanpa `:3000`
- hasil ini diperlakukan sebagai catatan lokal environment testing, bukan asumsi default semua environment
- saat mode development, error invalid challenge token masih menampilkan `stack` di response; ini cocok untuk debug lokal tetapi belum ideal untuk surface production

## Tambahan Verifikasi API Otomatis 25 Mar 2026

Selain test manual via Postman, ada verifikasi tambahan dari automated API suite lokal.

- `npm test` lulus `9/9`
- tambahan coverage baru memastikan endpoint user yang belum sempat dicek manual juga ikut tervalidasi

Endpoint yang ikut diverifikasi otomatis:

- `POST /api/v1/auth/login` juga lolos untuk login memakai `email`
- `GET /api/v1/users/check/:identifier` lolos untuk user yang ada dan user yang tidak ada
- `GET /api/v1/users/wallet` lolos untuk token valid
- `GET /api/v1/users/wallet` menolak request tanpa token dengan `401`
- `GET /api/v1/users/wallet` menolak token invalid dengan `403`

Catatan:

- blok ini adalah hasil verifikasi otomatis dari test suite, bukan tambahan klik manual dari browser atau Postman
- karena itu checklist manual di bawah tetap dibiarkan apa adanya jika memang belum kamu centang sendiri

## Tambahan Sinkronisasi Dev Flow 25 Mar 2026

Perapihan tambahan yang ditutup pada `25 Mar 2026`:

- `npm run dev` sekarang menjalankan backend restart dan browser live reload sekaligus untuk file `public/*`
- page route HTML sekarang menyisipkan client livereload saat mode development aktif, sehingga perubahan frontend bisa terlihat setelah satu refresh bootstrap awal
- navbar portal untuk `landing`, `login`, `topup`, dan `dashboard` sekarang disinkronkan supaya struktur menu dan link `Fitur` tidak divergen
- responsive navbar desktop menengah dirapikan agar label `Dashboard` tidak membuat komposisi nav cepat pecah
- locale browser seperti `en-US` dinormalisasi ke `en` agar request locale tidak jatuh ke file yang tidak ada
- bootstrap schema SQLite lokal sekarang aman untuk development kosong, sehingga auth flow tidak jatuh hanya karena tabel belum terbentuk

Verifikasi tambahan yang sudah lolos:

- live reload development terbukti memuat perubahan file `public/*` tanpa refresh manual setelah bootstrap awal
- browser smoke suite lulus `12/12`
- backend API suite tetap lulus `9/9`

### Checklist Test API Manual

- [x] `POST /api/v1/auth/register` berhasil membuat akun baru
- [x] `POST /api/v1/auth/login` berhasil untuk login dengan `username`
- [x] `GET /api/v1/users/game-uid` berhasil menampilkan status UID verified
- [x] `POST /api/v1/users/game-uid/link` berhasil membuat challenge baru
- [x] `POST /api/v1/users/game-uid/verify` berhasil untuk challenge token valid
- [x] `GET /api/v1/products` berhasil menampilkan katalog produk
- [x] `POST /api/v1/topup/create-order` berhasil untuk user dengan UID verified
- [x] `POST /api/v1/topup/dev/simulate-success` berhasil mengubah order normal menjadi `success`
- [x] `GET /api/v1/users/transactions` berhasil menampilkan transaksi normal dengan `grant_status: success`
- [x] `POST /api/v1/topup/create-order` dengan `product_id` salah ditolak dengan `Invalid Product ID`
- [x] `POST /api/v1/topup/create-order` tanpa token ditolak dengan `Access denied. No token provided.`
- [x] `POST /api/v1/users/game-uid/verify` dengan token salah ditolak dengan `Invalid challenge token`
- [x] relink ke UID `AR-REVIEW-7007` berhasil
- [x] order untuk UID `AR-REVIEW-7007` berhasil masuk `needs_manual_review`
- [x] history transaksi berhasil menampilkan `grant_status: needs_manual_review` untuk order review

### Checklist Verifikasi API Otomatis

- [x] `POST /api/v1/auth/login` berhasil untuk login dengan `email`
- [x] `GET /api/v1/users/check/:identifier` berhasil untuk user existing
- [x] `GET /api/v1/users/check/:identifier` berhasil mengembalikan `404` untuk user missing
- [x] `GET /api/v1/users/wallet` berhasil untuk token valid
- [x] `GET /api/v1/users/wallet` menolak request tanpa token
- [x] `GET /api/v1/users/wallet` menolak token invalid
- [x] automated API suite lokal lulus `9/9`

### Persiapan

- [ ] pastikan dev server aktif di `http://localhost:3000`
- [x] siapkan 1 akun test; pada test hari ini akun berhasil dibuat via endpoint `POST /api/v1/auth/register`
- [ ] siapkan browser desktop dan DevTools mobile mode

### Test Halaman Publik

- [x] buka `/` dan pastikan landing page tampil normal
- [x] buka `/login` dan pastikan form login tampil
- [x] buka `/topup` dan pastikan halaman top-up tampil
- [x] buka `/mock-checkout` dan pastikan halaman mock checkout tampil
- [x] buka `/login.html` dan pastikan redirect ke `/login`
- [x] buka `/topup.html` dan pastikan redirect ke `/topup`
- [x] buka `/dashboard.html` saat belum login dan pastikan diarahkan ke login

### Test Navbar Dan Responsive

- [ ] di landing page, aktifkan mode mobile lalu klik hamburger menu
- [ ] pastikan menu mobile terbuka dan tidak langsung tertutup lagi
- [ ] pastikan link di navbar masih bisa dipakai setelah menu mobile dibuka

### Test Login Dan Auth Gate

- [x] login memakai `username`
- [ ] login memakai `email`
- [ ] buka `/dashboard` tanpa login dan pastikan auth gate jalan
- [ ] logout dari dashboard atau top-up dan pastikan sesi lokal dibersihkan

### Test UID Linking

- [ ] di dashboard, cek status awal `game UID`
- [x] link `game UID` baru
- [x] selesaikan verify `game UID` dengan challenge flow stub
- [x] pastikan status berubah jadi linked dan verified

### Test Guard Top-Up

- [ ] coba create order tanpa `game UID` verified dan pastikan ditolak
- [x] setelah `game UID` verified, coba create order dan pastikan berhasil
- [x] pastikan order baru berstatus `pending`

### Test Payment Stub Dan History

- [x] dari API top-up, buat order untuk salah satu paket
- [x] jalankan simulasi sukses di mode development
- [x] pastikan order berubah ke `success`
- [x] riwayat transaksi via API menampilkan transaksi yang baru dibuat
- [x] riwayat transaksi via API menampilkan `status`, `payment_state`, dan `grant_status`

### Ringkasan Data Uji Yang Sudah Lolos

- akun uji berhasil dibuat dengan username `tayo3`
- `game UID` yang diuji: `AR123456`
- contoh order yang berhasil dibuat: `TOPUP-1774410926746-5`
- status akhir simulasi pembayaran: `success`
- contoh order manual review: `TOPUP-1774411751769-5`
- status akhir order manual review: `needs_manual_review`

### Test Skenario Manual Review

- [x] link dan verify `game UID` yang mengandung kata `REVIEW` atau `MANUAL`
- [x] buat order lalu simulasikan sukses
- [x] pastikan hasil akhir masuk `needs_manual_review`, bukan `success`

### Test API Docs Dasar

- [ ] buka `/api-docs` dan pastikan Swagger UI tampil
- [ ] cek endpoint `Auth`, `Users`, `Topup`, dan `Products` muncul
- [ ] cek schema transaksi memuat `grant_status`, `grant_reference`, dan `payment_state`

### Belum Bisa Dianggap Final Dari Test Web Ini

- [ ] integrasi game backend real masih belum ada; yang dites sekarang masih stub
- [ ] Airwallex live credential dan live checkout belum diuji production
- [ ] gating production untuk `/api-docs` belum final

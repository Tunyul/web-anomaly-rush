# T01 Portal Blueprint, Order Lifecycle, And API Boundary

Tanggal keputusan penutupan: `25 Mar 2026`

Dokumen ini menutup dua task T01 yang tersisa:

- `16 Mar 2026`: finalisasi sitemap portal serta dependency map antar modul inti
- `25 Mar 2026`: tutup order lifecycle, status order, boundary API web ke game backend, dan blocker list awal

Dokumen ini melanjutkan [docs/t01-scope-freeze-auth-uid-decisions-2026-03-15.md](/home/tayo/projects/web-anomaly-rush/docs/t01-scope-freeze-auth-uid-decisions-2026-03-15.md) dan menjadi source of truth untuk blueprint portal sebelum integrasi game backend real dibuka.

Catatan tanggal:

- keputusan scope dan auth/UID model dikunci pada `14-15 Mar 2026`
- sitemap dan dependency map ditutup untuk kebutuhan T01 pada `16 Mar 2026`
- lifecycle order, status final, boundary API minimum, dan blocker awal dikunci pada `25 Mar 2026`

## Sitemap Portal Final

Sitemap Phase 1 yang dikunci:

- `/` = beranda portal resmi, update ringkas, trust cue, dan CTA utama ke top-up atau dashboard
- `/login` = login web account
- `/topup` = halaman transaksi resmi untuk user yang sudah punya `game UID` linked dan verified
- `/dashboard` = akun, status `game UID`, ringkasan pemain, dan riwayat transaksi
- `/mock-checkout` = halaman development untuk flow Airwallex mock, bukan entry publik production
- `/help`, `/privacy`, `/terms`, dan `/refund` tetap wajib di roadmap konten Phase 1 walau file terpisahnya belum ada

Aturan navigasi yang dikunci:

- `Top Up` harus selalu muncul di navigasi utama
- `Login` berubah ke `Dashboard` setelah user punya sesi
- `Dashboard` bukan homepage
- legal/support tetap harus mudah ditemukan saat portal mendekati live

## Dependency Map Antar Modul Inti

### Portal publik

- landing dan CTA publik bergantung pada [public/index.html](/home/tayo/projects/web-anomaly-rush/public/index.html), [public/js/landing.js](/home/tayo/projects/web-anomaly-rush/public/js/landing.js), [public/js/landing-data.js](/home/tayo/projects/web-anomaly-rush/public/js/landing-data.js), dan [public/js/portal-nav.js](/home/tayo/projects/web-anomaly-rush/public/js/portal-nav.js)
- modul ini tidak menjadi source of truth untuk auth, order, atau grant

### Auth web

- auth browser bergantung pada [public/login.html](/home/tayo/projects/web-anomaly-rush/public/login.html) dan [public/js/auth.js](/home/tayo/projects/web-anomaly-rush/public/js/auth.js)
- auth backend bergantung pada [src/routes/authRoutes.js](/home/tayo/projects/web-anomaly-rush/src/routes/authRoutes.js), [src/controllers/authController.js](/home/tayo/projects/web-anomaly-rush/src/controllers/authController.js), [src/utils/auth.js](/home/tayo/projects/web-anomaly-rush/src/utils/auth.js), [src/models/User.js](/home/tayo/projects/web-anomaly-rush/src/models/User.js), [src/models/Wallet.js](/home/tayo/projects/web-anomaly-rush/src/models/Wallet.js), dan audit log

### Link dan verify `game UID`

- flow browser bergantung pada [public/js/game-uid.js](/home/tayo/projects/web-anomaly-rush/public/js/game-uid.js)
- flow backend bergantung pada [src/routes/userRoutes.js](/home/tayo/projects/web-anomaly-rush/src/routes/userRoutes.js), [src/controllers/userController.js](/home/tayo/projects/web-anomaly-rush/src/controllers/userController.js), [src/services/gameUidService.js](/home/tayo/projects/web-anomaly-rush/src/services/gameUidService.js), dan [src/models/User.js](/home/tayo/projects/web-anomaly-rush/src/models/User.js)
- top-up tidak boleh berjalan tanpa hasil verified dari modul ini

### Katalog produk

- katalog saat ini bergantung pada [src/routes/productRoutes.js](/home/tayo/projects/web-anomaly-rush/src/routes/productRoutes.js), [src/controllers/productController.js](/home/tayo/projects/web-anomaly-rush/src/controllers/productController.js), dan [src/utils/products.js](/home/tayo/projects/web-anomaly-rush/src/utils/products.js)
- harga, amount, dan metadata checkout web tetap membaca sumber ini sampai catalog service real dibuat

### Order, checkout, settlement, dan grant

- create-order bergantung pada [src/controllers/topupController.js](/home/tayo/projects/web-anomaly-rush/src/controllers/topupController.js), [src/models/TopupTransaction.js](/home/tayo/projects/web-anomaly-rush/src/models/TopupTransaction.js), [src/services/airwallexService.js](/home/tayo/projects/web-anomaly-rush/src/services/airwallexService.js), dan user yang sudah verified
- settlement bergantung pada webhook Airwallex, [src/services/topupSettlementService.js](/home/tayo/projects/web-anomaly-rush/src/services/topupSettlementService.js), [src/services/gameBackendService.js](/home/tayo/projects/web-anomaly-rush/src/services/gameBackendService.js), [src/models/GrantLedger.js](/home/tayo/projects/web-anomaly-rush/src/models/GrantLedger.js), dan audit log
- dashboard/history hanya membaca hasil backend dari [public/js/dashboard.js](/home/tayo/projects/web-anomaly-rush/public/js/dashboard.js)

## Order Lifecycle Final

Flow final yang dikunci:

1. user login ke web
2. user link `game UID`
3. user selesaikan challenge verification
4. user pilih paket
5. backend membuat order `pending`
6. backend membuat checkout Airwallex
7. provider mengirim hasil pembayaran
8. jika sukses tervalidasi, order masuk `paid`
9. backend mengirim grant request dan order masuk `granting`
10. order menjadi `success` hanya setelah grant diakui aman
11. mismatch, ambiguity, atau timeout grant masuk `needs_manual_review`

Status order final yang dikunci:

- `pending`
- `paid`
- `granting`
- `success`
- `failed`
- `cancelled`
- `expired`
- `needs_manual_review`

Catatan repo saat ini:

- model transaksi sudah mendukung semua status di atas
- settlement saat ini sudah menyimpan metadata payment dan grant
- grant adapter masih berupa stub internal, jadi integrasi game backend real belum selesai walau lifecycle teknisnya sudah terbentuk
- wallet lokal masih dipakai sebagai ledger atau mirror sementara setelah grant stub sukses; ini belum boleh dianggap final untuk integrasi game backend production

## Sinkronisasi Repo Per 25 Mar 2026

Temuan implementasi yang sudah selaras dengan keputusan T01:

- [src/models/TopupTransaction.js](/home/tayo/projects/web-anomaly-rush/src/models/TopupTransaction.js) sudah menyimpan `game_uid` dan status order final seperti `pending`, `paid`, `granting`, `success`, `failed`, `cancelled`, `expired`, dan `needs_manual_review`.
- [src/controllers/topupController.js](/home/tayo/projects/web-anomaly-rush/src/controllers/topupController.js) sudah memblok create-order bila user belum punya `game UID` verified dan sudah menyimpan `game_uid` di transaksi saat order dibuat.
- [src/services/topupSettlementService.js](/home/tayo/projects/web-anomaly-rush/src/services/topupSettlementService.js) sudah menjalankan urutan `paid -> granting -> success/needs_manual_review` dan menangani status terminal `failed`, `expired`, serta `cancelled`.
- [src/services/gameBackendService.js](/home/tayo/projects/web-anomaly-rush/src/services/gameBackendService.js) sudah menjadi adapter server-side stub untuk submit grant ke target `game UID`, tetapi belum menjadi adapter production ke game backend nyata.
- [test/api.test.js](/home/tayo/projects/web-anomaly-rush/test/api.test.js) sudah meng-cover flow order tanpa UID verified, sukses settlement, webhook duplicate, cancel flow, dan manual review.

Hal yang masih sengaja dianggap transisi:

- wallet web lokal masih bertindak sebagai mirror grant setelah stub sukses, sehingga grant final production belum sepenuhnya lepas dari wallet internal repo
- retry policy, timeout policy, dan persistence untuk external grant identifier masih butuh finalisasi di task integrasi berikutnya

## Boundary API Web Ke Game Backend

Prinsip boundary yang dikunci:

- semua request ke game backend harus server-to-server
- browser tidak boleh langsung memanggil game backend
- `order_id` harus menjadi kunci idempotency grant
- `game_uid` harus dinormalisasi sebelum lintas sistem
- web backend adalah source of truth untuk order/payment state
- game backend adalah source of truth untuk validitas pemain dan hasil grant final

Kontrak minimum yang dibutuhkan:

### Start UID verification

- request minimum:

```json
{
  "web_user_id": 42,
  "game_uid": "AR123456"
}
```

- response minimum:

```json
{
  "game_uid": "AR123456",
  "challenge_token": "stub_xxxxxxxxxxxxxxxxxxxxxxxx",
  "challenge_code": "AR-12AB34",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  }
}
```

### Confirm UID verification

- request minimum:

```json
{
  "web_user_id": 42,
  "game_uid": "AR123456",
  "challenge_token": "stub_xxxxxxxxxxxxxxxxxxxxxxxx"
}
```

- response minimum:

```json
{
  "verified_at": "2026-03-15T10:00:00.000Z",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  }
}
```

### Get player summary

- response minimum:

```json
{
  "player_name": "Ranger-ABCD",
  "game_uid": "AR123456",
  "region": "SEA",
  "level": 27
}
```

### Submit grant

- request minimum:

```json
{
  "order_id": "TOPUP-1710000000000-1",
  "game_uid": "AR123456",
  "product_id": "gem_550",
  "grant_type": "gems",
  "grant_amount": 550,
  "currency": "IDR",
  "payment_provider": "airwallex",
  "provider_reference": "awx_ref_123"
}
```

- response minimum untuk stub sinkron saat ini:

```json
{
  "grant_id": "grant_123",
  "state": "success",
  "granted_at": "2026-03-15T10:02:00.000Z"
}
```

- untuk adapter real yang asinkron, response awal boleh berupa state `accepted` selama ada acknowledgment lanjutan yang mengikat hasil grant final

### Grant acknowledgment

- response minimum:

```json
{
  "grant_id": "grant_123",
  "order_id": "TOPUP-1710000000000-1",
  "state": "success",
  "granted_at": "2026-03-15T10:02:00.000Z"
}
```

## Blocker List Awal

- game backend real untuk verify `game UID` belum tersedia; repo masih memakai stub
- game backend real untuk grant gem/item belum tersedia
- wallet ledger lokal masih menjadi mirror sementara, sehingga flow production belum sepenuhnya merepresentasikan grant final di sistem game
- halaman `Help`, `Privacy`, `Terms`, dan `Refund` belum dibuat
- source of truth katalog masih statis di codebase
- retry policy, timeout policy, dan external grant ID persistence untuk integrasi real belum final

## Definisi Selesai

Task `16 Mar 2026` dan `25 Mar 2026` dianggap selesai jika:

- sitemap portal final sudah dikunci
- dependency map antar modul inti sudah jelas
- order lifecycle dan arti status order sudah dikunci
- boundary API minimum web ke game backend sudah jelas
- blocker awal sudah bisa dipakai sebagai input task T05 dan T06

Dengan dokumen ini, blok `T01` dinyatakan tertutup pada `25 Mar 2026` secara keputusan dan blueprint, walau implementasi teknis berikutnya tetap berjalan di task-task lanjutan.

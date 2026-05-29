# Top-Up Page User Flow Repair — 2026-05-25

## Scope

Perbaikan ini memulihkan halaman `public/topup.html` agar usable dari sudut pandang user:

- user melihat status akun dan UID sejak awal;
- user bisa menautkan UID lalu konfirmasi challenge;
- user bisa memilih produk resmi;
- user bisa memilih metode pembayaran yang didukung backend;
- user melihat ringkasan paket, pembayaran, dan total;
- user membuat order melalui endpoint create-order, bukan direct frontend grant;
- user melihat order terbaru dan link pembayaran.

## Files

| File                                | Peran                                                     |
| ----------------------------------- | --------------------------------------------------------- |
| `public/topup.html`                 | Struktur konten halaman topup                             |
| `public/css/features/topup.css`     | Styling meta akun, UID action, payment card, CTA checkout |
| `public/js/features/topup.js`       | State, event binding, UID API flow, create-order flow     |
| `public/js/features/topup-ui.js`    | Render produk, akun, UID, order, summary                  |
| `public/js/features/topup-utils.js` | Feedback helper null-safe                                 |

## User Flow Aktual

1. User membuka `/topup`.
2. Header topup menampilkan hero, trust banner, akun, UID, metode pembayaran cepat, dan order terbaru.
3. User login jika belum punya session.
4. User mengisi Game UID lalu klik `Tautkan UID`.
5. Portal memanggil `POST /api/v1/users/game-uid/link`.
6. Portal menampilkan challenge code dari backend.
7. User klik `Konfirmasi`.
8. Portal memanggil `POST /api/v1/users/game-uid/verify`.
9. Setelah UID verified, tombol `Buat Pesanan` aktif.
10. User memilih produk dan metode pembayaran.
11. Portal memanggil `POST /api/v1/topup/create-order`.
12. Portal menampilkan order terbaru dan `Buka link pembayaran`.

## Product Source

Produk frontend fallback disamakan dengan katalog backend:

| Product ID        |      Price | Grant                |
| ----------------- | ---------: | -------------------- |
| `gems_small`      |  Rp 15.000 | 100 gems             |
| `gems_standard`   |  Rp 45.000 | 330 gems             |
| `gems_big`        |  Rp 99.000 | 950 gems             |
| `gems_mega`       | Rp 199.000 | 2500 gems            |
| `starter_bundle`  |  Rp 29.000 | 1000 coins, 100 gems |
| `progress_bundle` |  Rp 59.000 | 2500 coins, 250 gems |
| `cosmetic_bundle` |  Rp 49.000 | 1500 coins, 200 gems |

Primary source: `src/utils/catalogPolicy.js`, `docs/game-source/TOPUP_PRODUCT_LIST.md`.

## Payment Methods

Metode yang ditampilkan dibatasi ke metode yang didukung `DEFAULT_PAYMENT_METHODS`:

- `card`
- `apple_pay`
- `google_pay`
- `bank_transfer`

Tidak ada e-wallet lokal ditampilkan karena backend policy saat ini belum mendukung `ovo`, `dana`, `gopay`, atau `shopeepay`.

## DOM Contract Restored

Elemen berikut ditambahkan atau dipulihkan agar kompatibel dengan `topup-ui.js`:

- `#productsGrid`
- `#selectedPackage`
- `#selectedPayment`
- `#selectedTotal`
- `#btnPay`
- `#pageFeedback`
- `#uidValue`
- `#uidStatusValue`
- `#accountHeroName`
- `#orderStatusCard`

## Behavioral Changes

- `topup.js` tidak lagi menampilkan aksi direct grant sebagai flow user.
- Tombol utama memakai `/api/v1/topup/create-order`.
- UID verification tidak lagi dibuat sukses lokal di browser; status UID berasal dari backend user API.
- Static fallback product price disamakan dengan katalog backend.
- `renderOrderStatus()` tidak menghilangkan kartu order saat belum ada order; state kosong tetap terlihat dengan `-`.
- Feedback helper dibuat null-safe agar halaman tidak crash saat elemen feedback tidak tersedia.

## Benchmark Patterns Applied

Pola benchmark yang dipakai:

- top-up sebagai surface utama;
- login/account visible;
- UID/player ID verification sebelum checkout;
- product grid dengan card visual;
- payment methods visible sebelum order;
- trust signal dekat entry point;
- order status visible setelah create-order.

Referensi lokal:

- `docs/references/topup-portal-websites.md`
- `docs/references/game-landing-topup-websites.md`
- `docs/references/topup-portal-reference-analysis-2026-05-16.md`

## Verification

Executed:

- `node --check public/js/features/topup.js`
- `node --check public/js/features/topup-ui.js`
- `node --check public/js/features/topup-utils.js`

Not executed:

- `npm run build:ui`
- `npm run lint`
- `npm run test:*`
- browser smoke/E2E

Reason: no direct command to run build/test.

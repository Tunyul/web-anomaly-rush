# Anomaly Rush Landing + Top-Up Technical Design

Tanggal: 2026-04-05

## Tujuan

Dokumen ini menerjemahkan pola terbaik dari referensi official game portal, official web store, dan game-platformer showcase menjadi arah desain yang bisa dipasang ke repo `web-anomaly-rush` tanpa mengubah flow transaksi inti.

Target produk:

- landing page resmi yang terasa seperti game world, bukan dashboard
- top-up portal resmi yang terasa aman, jelas, dan account-linked
- integrasi Airwallex tetap berjalan lewat flow yang sudah ada

Deliverable mock-up yang menyertai dokumen ini ada di:

- `public/mockups/anomaly-rush-landing-topup-concept.html`

## Sintesis Referensi

### 1. Hero dan world-building

Pola yang paling kuat dari `Hollow Knight`, `Ori`, `Cuphead`, `Dead Cells`, dan `NIKKE`:

- hero selalu menjual fantasi game dulu, bukan fitur teknis
- satu visual utama dipakai untuk membangun dunia dan mood
- section setelah hero memecah konten menjadi blok editorial yang mudah dipindai
- CTA primer dibatasi agar fokus tetap kuat

Implikasi untuk Anomaly Rush:

- hero harus menjual `2D side-scrolling anomaly platformer`
- copy hero tidak boleh terdengar seperti payment portal
- elemen top-up muncul sebagai CTA dan trust lane, bukan sebagai isi hero tunggal

### 2. Official portal dan trust cue

Pola yang kuat dari `AllstarUnion`, `VNGGames`, `HoYoverse`, dan `Supercell`:

- web payment diposisikan sebagai `official channel`
- akun atau role/UID dijadikan context sebelum user memilih pembayaran
- order history dan support selalu mengandalkan `order ID`
- official store dibedakan jelas dari fake website atau kanal tidak resmi

Implikasi untuk Anomaly Rush:

- panel akun dan UID tetap harus terlihat sebelum checkout
- trust cue tidak cukup hanya dengan logo; perlu teks eksplisit tentang official store, UID target, dan status order
- status `pending`, `success`, `failed`, dan `manual_review` harus mudah dibaca dari surface store

### 3. Pemisahan live catalog vs roadmap

Pola yang berulang di official store game mobile:

- produk yang bisa dibeli sekarang harus dipisah tegas dari produk yang akan datang
- live offer diberi treatment visual yang lebih kuat
- upcoming offer tetap boleh terlihat untuk memberi arah produk, tetapi tidak boleh membuat checkout ambigu

Implikasi untuk Anomaly Rush:

- `100 Diamond Pack` dan `550 Diamond Pack` tetap menjadi lane live Phase 1
- `Portal Pass`, `Rift VIP`, `Clean Run`, dan bundle hanya tampil sebagai roadmap cards sampai backend live

## Prinsip Desain

1. `Landing is for belief`
   Landing membangun dunia, trust, dan arah aksi utama.

2. `Store is for execution`
   Top-up page fokus pada account gate, live product, payment choice, dan order visibility.

3. `Identity before payment`
   Login dan UID verified harus dibaca sebagai syarat sistem, bukan sekadar notifikasi kecil.

4. `Status is part of the product`
   User harus selalu bisa memahami apakah order masih pending, sukses, gagal, atau perlu review.

5. `Visual brand before monetization`
   Anomaly Rush tetap harus terasa seperti game platformer absurd yang punya official store, bukan toko generik dengan skin game.

## Information Architecture

### Landing page

Urutan section yang disarankan:

1. Hero cinematic
2. Portal lanes
3. Live packs preview
4. Account-linked purchase explanation
5. Update and trust strip
6. Footer with official/support/payment cues

Peran tiap section:

- Hero: value proposition, CTA `Open Official Store`, CTA `View Update`
- Portal lanes: memisahkan `Play`, `Top Up`, dan `Track Orders`
- Live packs preview: menunjukkan dua SKU aktif tanpa membuka checkout penuh di landing
- Account-linked explanation: menjelaskan login, UID verify, Airwallex, dan order status

### Top-up page

Urutan surface yang disarankan:

1. Store shell summary
2. Account and UID rail
3. Live catalog
4. Payment method
5. Order result and status
6. Trust and escalation notes

Peran tiap surface:

- Account rail: user identity, UID status, challenge verification, wallet snapshot
- Live catalog: hanya SKU aktif yang benar-benar bisa dibeli
- Payment method: tetap singkat, tidak berubah menjadi payment marketplace
- Order result: order ID, payment URL, current status, next action

## Wireframe Ringkas

```text
LANDING
+--------------------------------------------------------------+
| NAV: Home | Updates | Top Up | Help | Login                  |
+--------------------------------------------------------------+
| HERO: world image | brand statement | 2 CTA | trust summary  |
+--------------------------------------------------------------+
| PORTAL LANES: Play / Top Up / Track Orders                   |
+--------------------------------------------------------------+
| LIVE PACKS PREVIEW: 100 Diamond | 550 Diamond | Roadmap      |
+--------------------------------------------------------------+
| OFFICIAL FLOW: Login -> Verify UID -> Pay -> Track status    |
+--------------------------------------------------------------+

TOP-UP
+--------------------------------------------------------------+
| STORE SHELL: live rules, release note, trust cue             |
+------------------------------+-------------------------------+
| ACCOUNT + UID RAIL           | LIVE CHECKOUT                 |
| login state                  | live product cards            |
| player + wallet              | payment methods               |
| UID form + challenge         | order summary                 |
+------------------------------+-------------------------------+
| ORDER STATUS: pending / success / failed / manual-review     |
+--------------------------------------------------------------+
```

## Mapping Ke Repo Saat Ini

Perubahan visual besar bisa dipasang tanpa mengganti boundary runtime yang sudah ada.

### Landing

- `public/index.html`
  - pertahankan section `#heroSection`, `#hubSection`, `#commandDeckSection`, `#ctaSection`
- `public/js/landing-data.js`
  - tempat aman untuk memperbarui copy, metrics, card hierarchy, dan CTA labels
- `public/js/landing-renderer.js`
  - tempat aman untuk merakit ulang hero content dan summary cards
- `public/css/landing.css`
  - tempat aman untuk menata ulang hierarchy visual

### Top-up

- `public/topup.html`
  - pertahankan `#productsGrid`, `.payment-methods`, `#linkUidForm`, `#uidChallengeCard`, `#btnPay`, `#orderCard`
- `public/js/topup.js`
  - tidak perlu ubah kontrak API; cukup jaga guard login + UID verified + create-order
- `public/js/topup-ui.js`
  - tempat aman untuk memperkaya label, descriptor, dan order status presentation
- `public/css/topup.css`
  - tempat aman untuk memisahkan live checkout dan roadmap/non-live lanes

### Backend boundary yang harus tetap utuh

- `src/controllers/topupController.js`
- `src/routes/topupRoutes.js`
- `src/services/airwallexService.js`
- `src/services/topupSettlementService.js`

Aturan yang tidak boleh berubah:

- `POST /api/v1/topup/create-order` tetap membuat pending order dan payment session
- redirect tetap ke payment URL provider
- webhook tetap masuk ke `POST /api/v1/topup/webhook`
- duplicate webhook harus tetap berakhir sebagai `already_processed`
- settlement tetap idempotent dan transactional

## Komponen UI Yang Diusulkan

### Landing hero

Isi:

- brand title besar
- one-line genre/value statement
- dua CTA
- trust chips: `Official Store`, `Airwallex Checkout`, `UID Verified Delivery`
- side panel yang menjelaskan rule transaksi secara singkat

Kenapa:

- meniru kekuatan `visual-first` dari site platformer
- tetap menjaga entry ke top-up seperti portal resmi game mobile

### Portal lanes

Tiga card utama:

- `Play the World`
- `Top Up Live Packs`
- `Track Orders`

Kenapa:

- memisahkan motivasi user tanpa membanjiri hero
- meniru struktur editorial dari official site modern

### Live catalog strip

Isi:

- 2 card live dengan harga, grant summary, dan CTA state
- 3 sampai 4 roadmap card yang ditandai `Next`

Kenapa:

- menjaga clarity antara live commerce dan roadmap monetization

### Identity gate

Isi:

- account summary
- current UID value
- UID verification status
- challenge code block
- explanatory note bahwa grant akan selalu ke verified UID

Kenapa:

- ini adalah inti trust cue dari top-up portal
- user paham kenapa checkout terkunci

### Checkout console

Isi:

- live pack selection
- payment options
- summary card
- order status rail

Kenapa:

- page terasa seperti `control tower`, bukan form panjang
- action utama tetap jelas dari atas ke bawah

## Visual System

### Color direction

Gunakan baseline repo sekarang dan pertajam hierarchy:

- background: navy gelap dengan ambient cyan-magenta
- action primary: lime
- commerce accent: amber/gold
- system accent: cyan
- danger/manual review: red/orange

### Typography

Gunakan font repo yang sudah ada:

- `Fredoka` untuk heading dan numerik penting
- `Nunito` untuk body, status, helper text

### Motion

Motion yang aman:

- slow glow dan parallax ringan di hero
- stagger ringan untuk lane cards
- progress highlight saat state order berubah

Hindari:

- motion agresif di area checkout
- animasi yang mengganggu keterbacaan status

## UX Flow

1. User masuk ke landing page.
2. Hero menjelaskan bahwa Anomaly Rush punya official portal dan direct top-up lane.
3. User masuk ke top-up page.
4. User login.
5. User link dan verify Game UID.
6. User pilih live pack.
7. User pilih payment method.
8. `create-order` membuat pending order dan membuka payment URL Airwallex.
9. User menyelesaikan pembayaran.
10. Webhook masuk dan settlement berjalan.
11. Dashboard dan order card menampilkan hasil final.

State minimum yang harus terbaca di UI:

- `locked`
- `uid_linked_not_verified`
- `ready_to_pay`
- `pending_payment`
- `success`
- `failed`
- `manual_review`

## Airwallex Integration Notes

Tidak diperlukan perubahan arsitektur untuk mock-up ini.

Yang perlu dijaga saat implementasi nyata:

- label payment method tetap sinkron dengan capability Airwallex yang benar-benar aktif
- order summary menampilkan amount, currency, dan order ID dari response backend
- jangan expose data sensitif provider di UI atau log
- webhook verification dan settlement transaction tetap sepenuhnya di server

## Rencana Implementasi Bertahap

### Phase 1

- refresh landing hero
- tambah portal lanes
- perjelas live packs preview

### Phase 2

- refresh top-up shell
- pisahkan live catalog dan roadmap
- perjelas UID verification module

### Phase 3

- perjelas order status rail
- tambahkan smoke test untuk CTA utama dan selector top-up

## Catatan Mock-Up

Mock-up statis dibuat untuk:

- memvalidasi hierarchy visual
- memvalidasi hubungan landing dan store
- menjadi acuan implementasi bertahap

Mock-up tidak:

- memanggil API
- membuat order sungguhan
- mengubah flow settlement

## Sumber

### Official Top-up Portals

- KiosGamer: https://kiosgamer.co.id/
- Allstar Union (The Ants): https://theants.allstarunion.com/en
- Allstar Union Payment Platform: https://topup.allstarunion.com/Home?game_id=4&language=EN
- Moonlight Blade M Webpay: https://moonlightbladem.vnggames.com/en/news/guide/top-up-guide.html
- Revelation Webpay: https://revelation.vnggames.com/en/news/guide/how-to-top-up.html

### Game Publisher Sites

- Supercell: https://supercell.com/en/
- Century Games: https://www.centurygames.com/
- RO Global: https://roglobal.com/
- Lilith Games: https://www.lilith.com/
- 37Games: https://37games.com/
- HoYoverse Support: https://support.hoyoverse.com/hc/en-us/articles/50333855778841-What-should-I-do-if-I-have-a-problem-with-my-in-game-purchase

### Casual & Party Games

- Eggy Party: https://www.eggyparty.com/
- Stumble Guys: https://www.stumbleguys.com/id
- Candy Crush (King): https://www.king.com/game/candycrush
- Monopoly GO: https://www.monopolygo.com/
- Pudgy Party: https://pudgy.party/
- Bombergrounds: https://www.bombergrounds.com/
- Super Animal Royale: https://animalroyale.com/
- Gang Beasts: https://gangbeasts.game/
- Rubber Bandits: https://www.rubberbandits.game/
- Rumble Club: https://www.rumbleclub.gg/
- PK XD: https://playpkxd.com/

### Platformer References

- NIKKE: https://nikke-en.com/indexm.html
- Hollow Knight: https://www.hollowknight.com/
- Ori and the Will of the Wisps: https://www.orithegame.com/
- Cuphead: https://www.cupheadgame.com/
- Dead Cells: https://dead-cells.com/

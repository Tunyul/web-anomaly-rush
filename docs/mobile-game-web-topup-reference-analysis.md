# Mobile Game Web Top-Up Reference Analysis

Tanggal analisis: 2026-03-14

## Tujuan

Analisis ini dibuat untuk menetapkan arah produk web Anomaly Rush.

Masalah yang harus dijawab:

- game mobile sudah ada
- pemain butuh web resmi untuk informasi
- pemain butuh web resmi untuk top-up
- web tidak boleh terasa seperti admin panel acak

Kesimpulan utama:

- web ini harus diposisikan sebagai `official companion portal`
- homepage fokus pada identitas game, update, event, dan jalur masuk ke top-up
- top-up center fokus pada transaksi
- dashboard fokus pada akun dan riwayat

## Referensi Yang Dipelajari

### 1. The Ants Official Portal

Link:

- https://theants.allstarunion.com/en

Yang relevan:

- homepage bertindak sebagai hub resmi, bukan sekadar promo page
- hero visual menjadi elemen dominan pertama
- navigasi utama berisi `homepage`, `benefits`, `top-up`, `information`, `download`
- update dan informasi ditampilkan sebagai panel terpisah
- ada shortcut ke aksi penting seperti top-up dan community

Yang diambil:

- homepage web game mobile harus terasa seperti portal aktif
- top-up harus muncul di navigation level atas
- update board sebaiknya terlihat dekat bagian atas, tidak ditanam terlalu dalam

Yang tidak perlu ditiru mentah:

- tekstur dekoratif berlebihan
- elemen samping terlalu banyak
- ornament kompleks yang menambah beban visual

### 2. HoYoverse Top-Up Guidance

Link:

- https://cs.hoyoverse.com/new-csc-new-os-account-center-fe/index.html?page_id=19&login_type=visitor&lang=en-us&game_biz=platform_hyperion

Yang relevan:

- top-up web diperlakukan sebagai proses resmi yang terkait akun
- user harus memastikan akun, server, atau identitas pemain benar
- ada pemisahan jelas antara halaman informasi game dan proses pembelian

Yang diambil:

- top-up center tidak boleh ambigu
- akun target harus jelas
- flow pembelian harus terpisah dari halaman informasi

### 3. Supercell Store

Link:

- https://supercell.com/en/news/store-story/
- https://support.supercell.com/brawl-stars/en/articles/supercell-store.html
- https://store.supercell.com/

Yang relevan:

- store berbasis web diposisikan sebagai ekstensi resmi game
- ada nilai tambah khusus browser/store seperti promo, rewards, atau kenyamanan
- store tetap membawa trust cue: support, identitas resmi, game selection, account context

Yang diambil:

- top-up via web harus punya alasan jelas untuk dipakai
- harus ada trust cue yang kuat
- store dan homepage bisa terpisah fungsi tetapi tetap satu ekosistem resmi

### 4. TX Store

Link:

- https://www.tx.game/

Yang relevan:

- fokus sangat jelas: browser-based top-up center
- value proposition dijelaskan singkat
- trust, kemudahan, dan cakupan game menjadi pesan utama

Yang diambil:

- halaman top-up harus tegas dan sederhana
- paket, payment, dan account targeting lebih penting daripada dekorasi

## Pola Produk Yang Tepat Untuk Anomaly Rush

### Posisi Produk

Anomaly Rush web seharusnya dibangun sebagai:

- `Official game portal`
- `Official top-up center`
- `Player account access point`

Bukan sebagai:

- dashboard penuh di homepage
- microsite promosi satu halaman
- replika UI in-game

### Informasi Arsitektur Yang Disarankan

Struktur level atas:

1. `Beranda`
   - hero visual
   - CTA top-up
   - CTA login/dashboard
   - update ringkas
2. `Update / News`
   - patch note
   - event
   - notice
3. `Top Up`
   - account targeting
   - package grid
   - payment method
   - order summary
   - FAQ / trust cue
4. `Dashboard`
   - profil akun
   - wallet
   - gems
   - transaction history
5. `Help`
   - FAQ
   - payment issue
   - order issue

### Pembagian Tugas Per Halaman

Homepage:

- bangun trust
- tampilkan identitas game
- tampilkan update ringkas
- dorong user ke top-up dan dashboard

Top-up:

- jangan terlalu banyak narasi
- tampilkan identitas akun dengan jelas
- tampilkan paket
- tampilkan payment method
- tampilkan order result

Dashboard:

- tampilkan data akun nyata
- tampilkan riwayat transaksi
- jangan dijadikan landing page

## Prinsip UI Yang Harus Dipakai

### Homepage

- visual-first
- hero besar
- 1 sampai 2 CTA utama
- update board dekat fold atas
- badge store/download jelas
- top-up entry terlihat

### Top-up

- flow-first
- account clarity
- package clarity
- payment clarity
- status clarity

### Trust

- domain resmi
- identitas game konsisten
- badge store resmi
- payment info jelas
- history/status order jelas

## Prinsip Yang Harus Dihindari

- homepage terasa seperti admin/dashboard
- terlalu banyak panel kecil di hero
- terlalu banyak elemen dekoratif samping
- semua informasi dicampur dalam satu layar
- top-up dan dashboard bercampur tanpa batas yang jelas

## Ringkasan Keputusan Produk

Keputusan untuk repo ini:

- homepage = information hub + top-up entry
- top-up = halaman transaksi khusus
- dashboard = halaman akun khusus
- landing content dikelola dari satu sumber data
- visual hero harus dominan, tetapi flow utama tetap jelas

## Sumber

- The Ants Official Portal: https://theants.allstarunion.com/en
- HoYoverse Account/Top-Up Guidance: https://cs.hoyoverse.com/new-csc-new-os-account-center-fe/index.html?page_id=19&login_type=visitor&lang=en-us&game_biz=platform_hyperion
- Supercell Store Story: https://supercell.com/en/news/store-story/
- Supercell Store Support: https://support.supercell.com/brawl-stars/en/articles/supercell-store.html
- Supercell Store: https://store.supercell.com/
- TX Store: https://www.tx.game/

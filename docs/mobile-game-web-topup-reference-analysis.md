# Mobile Game Web Top-Up Reference Analysis

Tanggal analisis: 2026-03-15

## Tujuan

Analisis ini menetapkan arah produk web Anomaly Rush setelah membandingkan portal game mobile resmi yang menggabungkan:

- identitas game
- update / information
- top-up / store
- account access

Masalah yang harus dijawab:

- game mobile sudah ada
- pemain butuh web resmi untuk informasi
- pemain butuh web resmi untuk top-up
- web tidak boleh terasa seperti admin panel acak
- web harus terasa resmi, aman, dan nyambung ke akun game

Kesimpulan utama:

- web ini harus diposisikan sebagai `official companion portal`
- homepage fokus pada identitas game, update, event, dan jalur masuk ke top-up
- top-up center fokus pada transaksi resmi yang terkait akun
- dashboard fokus pada akun, UID verified, dan riwayat
- social/community boleh terlihat, tapi harus tetap sekunder terhadap CTA utama
- visual identity utama harus mengikuti screenshot game asli

Dokumen pembanding yang lebih khusus untuk The Ants ada di:

- [docs/game-ui-screenshot-reference.md](/home/tayo/projects/web-anomaly-rush/docs/game-ui-screenshot-reference.md)
- [docs/the-ants-similar-portal-reference-2026-03-15.md](/home/tayo/projects/web-anomaly-rush/docs/the-ants-similar-portal-reference-2026-03-15.md)

## Referensi Yang Paling Relevan

Urutan peran referensi:

- screenshot game asli = acuan visual utama
- The Ants dan Last Land = acuan IA portal
- Supercell Store dan EA FC Mobile Webstore = acuan trust dan flow account-linked top-up

### 1. The Ants Official Portal

Link:

- https://theants.allstarunion.com/en
- https://theants.topup.staruniongame.com/

Yang relevan:

- homepage bertindak sebagai `official portal`, bukan sekadar promo page
- navigasi primer menaruh `Top-up` dan `Information` di level yang sama pentingnya
- ada shortcut ke community dan channel resmi
- top-up dipisah ke surface tersendiri, jadi commerce tidak bercampur total dengan homepage
- update dan benefit ditata sebagai blok portal yang jelas

Yang diambil:

- homepage web game mobile harus terasa seperti portal aktif
- top-up harus muncul di navigation level atas
- update board sebaiknya terlihat dekat bagian atas, tidak ditanam terlalu dalam
- social/community bisa ditampilkan sebagai elemen pendukung, bukan isi hero utama

Yang tidak perlu ditiru mentah:

- tekstur dekoratif berlebihan
- shortcut terlalu banyak
- ornament kompleks yang menambah beban visual

### 2. Last Land Official Website

Link:

- https://www.lastland.io/

Yang relevan:

- struktur menu memisahkan `Homepage`, `Information`, `Pack Store`, `Game Top-up`, dan `My Account`
- info, store, top-up, dan akun berada di ekosistem resmi yang sama
- `My Account` diberi posisi yang eksplisit

Yang diambil:

- ini referensi paling dekat untuk susunan IA Anomaly Rush
- store / top-up / account harus jelas batasnya, tapi tetap terasa satu portal
- akun pemain harus jadi jalur resmi yang mudah ditemukan

### 3. Supercell Store

Link:

- https://store.supercell.com/
- https://supercell.com/en/news/new-store-features/
- https://supercell.com/en/news/stay-safe-from-fake-websites/

Yang relevan:

- store berbasis web diposisikan sebagai ekstensi resmi game
- trust cue dan anti-phishing menjadi bagian inti komunikasi
- account context selalu penting sebelum pembelian

Yang diambil:

- top-up via web harus punya trust cue yang kuat
- official store harus jelas berbeda dari situs palsu
- user harus merasa sedang bertransaksi di surface resmi

### 4. EA SPORTS FC Mobile Webstore

Link:

- https://help.ea.com/en/articles/fc-mobile/fc-mobile-webstore/

Yang relevan:

- top-up / webstore diperlakukan sebagai flow resmi yang terikat ke akun
- ada pemisahan yang jelas antara game utama dan transaksi di web
- benefit webstore dijelaskan tanpa mengubah homepage menjadi toko penuh

Yang diambil:

- akun target harus jelas sebelum transaksi
- flow pembelian harus terpisah dari halaman informasi
- top-up via web perlu alasan yang jelas untuk dipakai

### 5. Honor of Kings Official Website

Link:

- https://www.honorofkings.com/global-en/

Yang relevan:

- official site ini kuat di `hero visual`, `latest news`, `download`, dan identitas brand
- homepage bekerja sebagai hub resmi yang aktif

Yang diambil:

- hero visual tetap penting untuk first impression
- update/news perlu terlihat dekat dengan area atas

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
   - shortcut social/community sekunder
2. `Update / News`
   - patch note
   - event
   - notice
3. `Top Up`
   - account targeting
   - UID verified state
   - package grid
   - payment method
   - order summary
   - FAQ / trust cue
4. `Dashboard`
   - profil akun
   - status `game UID`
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
- tampilkan social/community sebagai pelengkap, bukan fokus utama

Top-up:

- jangan terlalu banyak narasi
- tampilkan identitas akun dengan jelas
- tampilkan status `game UID` dengan jelas
- tampilkan paket
- tampilkan payment method
- tampilkan order result

Dashboard:

- tampilkan data akun nyata
- tampilkan status `UID verified`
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
- social links ditempatkan sebagai cluster sekunder

### Top-up

- flow-first
- account clarity
- UID clarity
- package clarity
- payment clarity
- status clarity

### Trust

- domain resmi
- identitas game konsisten
- badge store resmi
- payment info jelas
- history/status order jelas
- cue keamanan tidak terasa seperti pop-up marketing

## Prinsip Yang Harus Dihindari

- homepage terasa seperti admin/dashboard
- terlalu banyak panel kecil di hero
- terlalu banyak elemen dekoratif samping
- semua informasi dicampur dalam satu layar
- top-up dan dashboard bercampur tanpa batas yang jelas
- social/community mengambil porsi lebih besar dari CTA utama

## Prioritas Referensi

Urutan acuan paling sehat untuk repo ini:

1. `The Ants` untuk pola portal resmi
2. `Last Land` untuk struktur menu dan pemisahan halaman
3. `Supercell Store` untuk trust dan browser-store behavior
4. `EA FC Mobile Webstore` untuk account-linked checkout logic
5. `Honor of Kings` untuk presentasi homepage

## Ringkasan Keputusan Produk

Keputusan untuk repo ini:

- homepage = information hub + top-up entry
- update = halaman terpisah yang tetap dekat ke homepage
- top-up = halaman transaksi khusus
- dashboard = halaman akun khusus
- social/community = pendukung sekunder, bukan fokus utama
- landing content dikelola dari satu sumber data
- visual hero harus dominan, tetapi flow utama tetap jelas

## Sumber

- The Ants Official Portal: https://theants.allstarunion.com/en
- The Ants Top-Up: https://theants.topup.staruniongame.com/
- Last Land Official Website: https://www.lastland.io/
- Supercell Store: https://store.supercell.com/
- Supercell News - New Store Features: https://supercell.com/en/news/new-store-features/
- Supercell News - Stay Safe From Fake Websites: https://supercell.com/en/news/stay-safe-from-fake-websites/
- EA Help - FC Mobile Webstore: https://help.ea.com/en/articles/fc-mobile/fc-mobile-webstore/
- Honor of Kings Official Website: https://www.honorofkings.com/global-en/

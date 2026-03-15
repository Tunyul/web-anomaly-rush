# The Ants Similar Portal Reference

Tanggal analisis: 2026-03-15

## Tujuan

Dokumen ini dibuat untuk:

- menganalisis struktur portal resmi `The Ants`
- mencari web resmi lain yang pola produknya mirip
- menentukan bagian mana yang layak dijadikan referensi untuk web Anomaly Rush

Cakupan analisis:

- fokus pada surface publik dan official page yang bisa diakses
- yang diambil adalah pola `information architecture`, positioning, trust cue, dan flow umum
- bukan reverse engineering flow transaksi internal yang tidak terbuka di halaman publik

Dokumen ini melengkapi referensi yang sudah ada di:

- [docs/mobile-game-web-topup-reference-analysis.md](/home/tayo/projects/web-anomaly-rush/docs/mobile-game-web-topup-reference-analysis.md)
- [docs/landing-data-reference.md](/home/tayo/projects/web-anomaly-rush/docs/landing-data-reference.md)

## Target Utama: The Ants Official Portal

Link utama:

- https://theants.allstarunion.com/en
- https://theants.topup.staruniongame.com/

Observasi utama dari portal:

- halaman depan diposisikan sebagai `official portal`, bukan sekadar landing promo
- navigasi atas menaruh `Benefits`, `Top-up`, `Information`, dan `Download` di level primer
- ada jalur ke `Creator Camp`, social/community, dan shortcut aksi penting
- konten update, benefit, dan channel komunitas dipisah jadi blok-blok yang jelas
- top-up dipisah ke surface tersendiri, jadi commerce tidak bercampur total dengan halaman info

Kenapa ini relevan:

- pola ini cocok dengan kebutuhan Anomaly Rush yang butuh `homepage + update + top-up + account access`
- top-up ditampilkan sebagai bagian resmi dari ekosistem game, bukan halaman asing
- struktur seperti ini menjaga trust karena user merasa tetap berada di portal resmi

Yang layak diambil:

- top-up sebagai item navigasi utama
- homepage sebagai hub informasi aktif
- update/information tidak ditaruh terlalu dalam
- social/community diberi tempat yang terlihat, tapi tidak mengganggu CTA utama

Yang jangan ditiru mentah:

- dekorasi samping yang terlalu ramai
- terlalu banyak shortcut kecil sekaligus
- panel visual berat yang bisa membuat halaman terasa padat

## Situs Pembanding Yang Mirip

### 1. Last Land Official Website

Link:

- https://www.lastland.io/

Tingkat kemiripan: `Sangat tinggi`

Alasan:

- navigasi resmi menaruh `Homepage`, `Information`, `Download`, `Pack Store`, `Game Top-up`, dan `My Account`
- ada pemisahan jelas antara info, store, top-up, dan akun
- ada komponen portal seperti news, sign-in, event, dan social links

Yang bisa diambil:

- arsitektur IA yang sangat dekat dengan kebutuhan Anomaly Rush
- pemisahan `store/top-up/account` tanpa memutus identitas portal utama
- `My Account` sebagai jalur akun yang eksplisit

Catatan:

- ini adalah referensi paling dekat untuk struktur menu dan pembagian halaman

### 2. Honor of Kings Official Website

Link:

- https://www.honorofkings.com/global-en/

Tingkat kemiripan: `Sedang`

Alasan:

- official site ini kuat di `hero visual`, `latest news`, `download`, dan identitas brand
- halaman depan bekerja sebagai hub resmi untuk update dan akuisisi user
- konten dibangun untuk menjaga hype dan trust, bukan menjadi dashboard

Yang bisa diambil:

- visual-first homepage
- penempatan `latest news` dekat bagian atas
- identitas game yang kuat sebelum user diarahkan ke aksi lain

Yang tidak cukup:

- pola commerce/top-up tidak sejelas The Ants atau Last Land

### 3. Supercell Store

Link:

- https://store.supercell.com/
- https://supercell.com/en/news/new-store-features/
- https://supercell.com/en/news/stay-safe-from-fake-websites/

Tingkat kemiripan: `Sedang`

Alasan:

- ini referensi kuat untuk `official browser store`
- store diposisikan sebagai perpanjangan resmi dari akun game, bukan toko pihak ketiga
- Supercell menekankan trust, keamanan, dan anti-phishing sebagai bagian inti pengalaman store

Yang bisa diambil:

- trust cue yang kuat untuk halaman top-up
- penekanan bahwa transaksi harus melekat ke akun yang benar
- official store harus jelas berbeda dari situs palsu

Yang tidak perlu ditiru mentah:

- pola multi-game store penuh, karena Anomaly Rush saat ini fokus satu game

### 4. EA SPORTS FC Mobile Webstore

Link:

- https://help.ea.com/en/articles/fc-mobile/fc-mobile-webstore/

Tingkat kemiripan: `Sedang`

Alasan:

- ini referensi untuk `account-linked webstore`
- EA menekankan login akun yang sesuai, daily rewards, loyalty point, dan benefits khusus webstore
- ada pemisahan yang jelas antara game utama dan transaksi di webstore

Yang bisa diambil:

- account context harus jelas sebelum pembelian
- webstore perlu alasan untuk dipakai, misalnya kenyamanan, history, reward, atau trust
- benefit top-up via web bisa dijelaskan tanpa membuat homepage jadi toko penuh

## Ringkasan Pola Yang Konsisten

Dari The Ants dan situs pembanding di atas, pola yang paling konsisten adalah:

1. `Homepage` berfungsi sebagai official hub
2. `Top-up / Store` selalu diberi jalur eksplisit di navigasi
3. `News / Information` dipisah dari flow transaksi
4. `Account context` harus jelas sebelum user bayar
5. `Trust cue` selalu kuat: official branding, download resmi, support, dan keamanan

## Implikasi Untuk Anomaly Rush

Arah yang paling masuk akal untuk Anomaly Rush:

- `Beranda` = official portal, hero visual, update ringkas, CTA ke top-up dan dashboard
- `Update` = notice, event, patch note
- `Top Up` = halaman transaksi khusus, bukan bagian yang bercampur dengan landing
- `Dashboard` = status akun, UID verified, dan riwayat transaksi
- `Help` = FAQ, issue pembayaran, issue order

## Rekomendasi Desain Dan IA

### Yang Sebaiknya Dipakai

- top-up sebagai item navigasi primer
- update board terlihat dekat area atas landing
- CTA utama dibatasi ke `Top Up` dan `Masuk Dashboard`
- social/community diletakkan sebagai rail atau cluster sekunder
- akun/UID dijadikan prasyarat jelas untuk transaksi

### Yang Sebaiknya Dihindari

- homepage terasa seperti admin panel
- top-up bercampur penuh dengan semua konten landing
- social link memenuhi area hero
- ornamen terlalu berat sehingga CTA utama tenggelam
- terlalu banyak shortcut kecil di satu layar

## Prioritas Referensi

Jika harus memilih urutan acuan:

1. `The Ants` untuk pola portal resmi
2. `Last Land` untuk struktur menu dan pemisahan portal/store/top-up/account
3. `Supercell Store` untuk trust dan official browser store behavior
4. `EA FC Mobile Webstore` untuk account-linked checkout logic
5. `Honor of Kings` untuk visual portal dan penempatan news

## Kesimpulan

`The Ants` tetap menjadi benchmark paling relevan untuk arah Anomaly Rush karena ia menggabungkan portal resmi, informasi, social/community, dan entry ke top-up dalam satu ekosistem yang konsisten.

Situs yang paling mirip secara struktur adalah `Last Land`.

Untuk kualitas produk Anomaly Rush, kombinasi referensi paling sehat adalah:

- `The Ants` + `Last Land` untuk information architecture
- `Supercell Store` + `EA FC Mobile Webstore` untuk trust dan account-linked top-up
- `Honor of Kings` untuk kualitas presentasi homepage

## Sumber

- The Ants Official Portal: https://theants.allstarunion.com/en
- The Ants Top-Up: https://theants.topup.staruniongame.com/
- Last Land Official Website: https://www.lastland.io/
- Honor of Kings Official Website: https://www.honorofkings.com/global-en/
- Supercell Store: https://store.supercell.com/
- Supercell News - New Store Features: https://supercell.com/en/news/new-store-features/
- Supercell News - Stay Safe From Fake Websites: https://supercell.com/en/news/stay-safe-from-fake-websites/
- EA Help - FC Mobile Webstore: https://help.ea.com/en/articles/fc-mobile/fc-mobile-webstore/

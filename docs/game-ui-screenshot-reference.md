# Game UI Screenshot Reference

Tanggal analisis: 2026-03-15

Folder sumber:

- [docs/assets/game-screenshots](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots)

## Status Dokumen

Dokumen ini menjadi `kunci utama` untuk referensi visual internal Anomaly Rush.

Aturan prioritas:

1. screenshot game asli = acuan visual utama
2. referensi eksternal seperti `The Ants`, `Last Land`, `Supercell Store`, dan `EA FC Mobile Webstore` = acuan struktur portal, trust cue, dan flow
3. implementasi web harus menyesuaikan gameplay identity Anomaly Rush, bukan menyalin visual game lain

## Tujuan

Screenshot di folder ini dipakai untuk:

- memahami identitas visual asli game
- menjaga web tetap terasa satu universe dengan game
- menentukan warna, bentuk tombol, panel, icon tone, dan suasana UI
- menghindari web yang terasa generik atau seperti template portal acak

## Screenshot Yang Dianalisis

Screen yang terlihat jelas:

- main menu
- language dropdown
- settings modal
- profile pemain
- toko
- progres skill
- misi harian / mingguan / tantangan
- hadiah season
- loading state
- gameplay state

## Temuan Visual Utama

### 1. Dunia visual game

Gaya visual game sangat jelas:

- cerah
- kartun
- ramah
- ringan
- arcade casual

Latar visual utamanya:

- langit biru muda
- awan putih besar
- layer bukit hijau
- tanah cokelat sederhana
- bentuk lingkungan yang lunak, bukan realistis

Implikasi untuk web:

- web harus terasa `playful official portal`
- jangan pakai visual enterprise, fintech, atau dashboard gelap generik
- background web boleh mengambil inspirasi dari `sky + layered hills + soft gradients`

### 2. Bahasa bentuk

Bentuk UI paling konsisten:

- tombol sangat rounded
- panel memakai sudut tumpul besar
- outline tebal
- shadow lembut tapi jelas
- modal memakai frame tebal dengan inner panel terang

Implikasi untuk web:

- pakai tombol rounded besar, bukan pill tipis generik
- card dan modal harus terasa tebal dan berisi
- gunakan border yang jelas, jangan hanya flat card putih tipis

### 3. Warna utama

Warna yang dominan:

- hijau lime untuk CTA penting
- biru cyan / aqua untuk panel dan tombol sekunder
- ungu untuk tombol utility atau settings
- kuning / emas untuk outline, badge, judul, dan reward
- gelap navy / charcoal untuk modal utama
- merah untuk close button atau aksi bahaya

Implikasi untuk web:

- CTA utama `Top Up` dan `Mulai / Masuk` sebaiknya berada di spektrum hijau-lime / kuning-hangat
- panel akun, info, dan trust cue bisa mengambil biru-cyan atau navy gelap
- warna ungu dipakai secukupnya sebagai utility accent, bukan warna utama brand web

### 4. Tipografi rasa visual

Walau screenshot tidak cukup untuk memastikan font asli, rasa tipografinya jelas:

- tebal
- besar
- friendly
- headline sangat ekspresif
- label tombol dibaca cepat

Implikasi untuk web:

- gunakan heading display yang tegas dan playful
- hindari font korporat netral yang terlalu formal
- tombol dan heading harus terasa energik, tapi tetap terbaca

### 5. Hierarki UI

Pola hirarki yang konsisten:

- fokus utama selalu besar dan mudah dibaca
- aksi primer hanya 1 sampai 3
- panel pendukung muncul sebagai modal terpisah
- HUD ditempatkan jelas di sisi kiri / kanan atas

Implikasi untuk web:

- homepage hanya boleh punya 1 sampai 2 CTA utama
- section update, top-up, dan dashboard preview harus jelas terpisah
- jangan isi hero dengan terlalu banyak micro-card

## Pola Screen Yang Penting

### Main Menu

Referensi:

- [Screenshot 2026-03-13 134555.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134555.png)
- [Screenshot 2026-03-13 134618.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134618.png)

Yang penting:

- logo besar di tengah
- tiga CTA utama sangat jelas
- HUD ringkas di kiri
- tombol utility di kanan atas
- identitas versi ada di kiri bawah

Yang diambil untuk web:

- hero web harus punya fokus tengah yang kuat
- CTA utama maksimal dua atau tiga
- brand/logo harus jadi pusat identitas, bukan sekadar pojok navbar

### Settings Dan Language

Referensi:

- [Screenshot 2026-03-13 134624.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134624.png)
- [Screenshot 2026-03-13 134618.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134618.png)

Yang penting:

- utility action ada di area kanan atas
- bahasa memakai flag + label jelas
- modal settings ringan dan mudah dipahami

Yang diambil untuk web:

- language switcher web boleh mengambil pola `flag + label`
- utility menu tidak perlu berat, cukup ringkas dan mudah dipakai

### Profile Pemain

Referensi:

- [Screenshot 2026-03-13 134800.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134800.png)

Yang penting:

- panel gelap dengan frame emas
- avatar jadi fokus
- stat pemain tampil ringkas
- tombol aksi dipisahkan dengan warna yang jelas

Yang diambil untuk web:

- dashboard pemain sebaiknya punya kartu profil utama yang terasa spesial
- status akun dan `game UID` bisa dipresentasikan di panel hero dashboard

### Toko Dan Progres Skill

Referensi:

- [Screenshot 2026-03-13 134808.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134808.png)
- [Screenshot 2026-03-13 134813.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134813.png)

Yang penting:

- produk ditampilkan dalam kartu yang jelas
- harga langsung terlihat
- progress memakai panel gelap dengan border terang
- angka dan status dibagi ke kotak-kotak kecil yang rapi

Yang diambil untuk web:

- kartu paket top-up harus besar dan jelas
- status progress akun atau loyalty nanti bisa memakai card-block serupa
- top-up page harus lebih dekat ke pola store daripada pola homepage

### Misi Dan Hadiah Season

Referensi:

- [Screenshot 2026-03-13 134601.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134601.png)
- [Screenshot 2026-03-13 134606.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134606.png)
- [Screenshot 2026-03-13 134612.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134612.png)
- [Screenshot 2026-03-13 134630.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134630.png)

Yang penting:

- tab misi sangat jelas
- progress bar dan reward mudah dibaca
- panel memakai warna hijau neon dan gelap sebagai kontras kuat

Yang diambil untuk web:

- update board dan reward/promo card bisa mengambil semangat panel ini
- tab atau filter web boleh meniru rasa aktif/inaktif yang tegas

### Gameplay Dan Loading

Referensi:

- [Screenshot 2026-03-13 134950.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134950.png)
- [Screenshot 2026-03-13 135000.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20135000.png)
- [Screenshot 2026-03-13 135010.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20135010.png)
- [Screenshot 2026-03-13 134550.png](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots/Screenshot%202026-03-13%20134550.png)

Yang penting:

- karakter, musuh, coin, dan gem sangat readable
- HUD sederhana
- loading screen sangat minimal
- feedback state tampil cepat dan tidak ribet

Yang diambil untuk web:

- iconografi dan ilustrasi web harus tetap ringan dan readable
- loading / empty state di web harus sederhana dan tetap in-universe

## Keputusan Visual Untuk Web

Kunci utama untuk implementasi web:

- visual web harus mengacu ke screenshot game asli, bukan ke referensi portal luar
- referensi luar hanya untuk struktur halaman, trust cue, dan pola flow
- homepage web harus terasa seperti `official portal` dari game yang sama
- top-up web harus terasa seperti ekstensi resmi dari universe game, bukan checkout template biasa
- dashboard harus terasa seperti `player profile panel`, bukan admin table generik

## Aturan Yang Tidak Boleh Dilanggar

- jangan bikin web dengan gaya enterprise SaaS
- jangan pakai warna netral dingin sebagai identitas utama
- jangan menjadikan navbar dan footer terasa generik
- jangan copy mentah layout gameplay ke web
- jangan menyalin visual game lain jika bertabrakan dengan identitas screenshot asli

## Prioritas Referensi Desain

Urutan prioritas desain sekarang:

1. [docs/assets/game-screenshots](/home/tayo/projects/web-anomaly-rush/docs/assets/game-screenshots)
2. [docs/game-ui-screenshot-reference.md](/home/tayo/projects/web-anomaly-rush/docs/game-ui-screenshot-reference.md)
3. [docs/the-ants-similar-portal-reference-2026-03-15.md](/home/tayo/projects/web-anomaly-rush/docs/the-ants-similar-portal-reference-2026-03-15.md)
4. [docs/mobile-game-web-topup-reference-analysis.md](/home/tayo/projects/web-anomaly-rush/docs/mobile-game-web-topup-reference-analysis.md)
5. [docs/landing-data-reference.md](/home/tayo/projects/web-anomaly-rush/docs/landing-data-reference.md)

## Kesimpulan

Screenshot game asli sekarang menjadi `source of truth visual` untuk Anomaly Rush web.

Artinya:

- visual identity web mengikuti game
- struktur portal dan top-up tetap boleh belajar dari referensi eksternal
- kalau ada benturan antara visual game asli dan referensi luar, yang menang adalah visual game asli

# Anomaly Rush Game Concept And Web Direction

Tanggal catat: 2026-03-27

Dokumen ini menjadi `core memory` untuk identitas game Anomaly Rush dan terjemahannya ke arah visual web.

## Status

Dokumen ini menyimpan:

- konsep inti game
- loop gameplay utama
- fantasi pemain
- sumber inspirasi tonal
- batas referensi agar brand tidak jadi copy tempelan
- arahan visual dan animasi yang cocok untuk web resmi

## Keputusan Terkunci Saat Ini

### Identitas Produk

- nama resmi publik: `Anomaly Rush`
- host atau domain handoff yang disebut saat ini: `anomaly-rush.wonderhostword.com`
- status domain: `provisional`, karena input masih berbentuk ingatan dan belum dikunci sebagai final source of truth

### Arah Brand

- web harus menjual game buatan sendiri sekaligus jalur top-up resmi game itu
- tagline final sudah dikunci per kalimat, tetapi arah tagline sudah jelas:
- harus `SEO-friendly`
- harus mudah dibaca secara global
- harus menekankan `official top-up portal`
- harus list produk yang tersedia (diamonds, coins, skins, subscription)
- harus fungsional dan jelas, bukan lore atau fantasy game

Tagline yang dikunci:

- `Official top-up portal for Anomaly Rush — get diamonds, coins, skins, and subscription passes.`

### Target Umur Dan Tone

- target umur: semua umur
- target rasa: ramah, ringan, absurd, dan cocok untuk anak, remaja, serta dewasa
- fungsi emosional: hiburan pelepas stres, bukan horror berat
- tone absurd yang diinginkan: `brainrot-lite`, bukan chaos yang agresif atau kasar

### Rating Konten

- tidak ada gore
- tidak ada kekerasan visual berat
- saat game over, pemain hanya jatuh dari ground
- batas visual seram harus tetap ringan dan tidak traumatik

### Sistem Progress Dan Monetisasi

- `coins` adalah resource hasil run biasa
- fungsi `coins`: upgrade dasar dan skin umum
- `diamond` adalah mata uang premium utama
- `diamond` tetap bisa didapat sedikit dari gameplay
- fokus top-up utama: `diamond`, `subscription`, dan `bundle`
- model `subscription` dibaca sebagai dua lapis:
- `monthly pass` untuk bonus harian dan reward
- `VIP pass` untuk bonus dan diskon store
- model `no ads`: dua opsi
- pembelian permanen
- benefit yang juga bisa masuk subscription

### Product System Yang Dikunci

### Top-Up Features (Web Only - Current Scope)

Hanya 4 kategori produk yang tersedia di web top-up portal:

1. `Diamond packs` — mata uang premium
2. `Coins` — mata uang standar in-game
3. `Skins` — item kosmetik
4. `Subscription passes` — Portal Pass (monthly) dan Rift VIP

**Catatan Penting:**

- Tidak ada fitur lain selain 4 kategori di atas
- Jangan referensi gameplay mechanics di copy web
- Copy harus jelas dan fungsional, bukan lore atau fantasy game
- Tagline dan CTA harus komunikasi produk yang tersedia

### Store Order Resmi

1. `diamond packs`
2. `Portal Pass`
3. `Rift VIP`
4. `Clean Run`
5. `Portal Bundles`

- nama komersial `monthly pass`: `Portal Pass`
- nama komersial `VIP pass`: `Rift VIP`
- nama komersial `no ads`: `Clean Run`
- `diamond packs` tetap satu-satunya lane checkout live untuk Phase 1
- `Portal Pass` adalah subscription bulanan dengan:
- claim diamond harian
- claim coins harian
- reward track boost
- `Rift VIP` adalah layer subscription tertinggi dengan:
- benefit `Portal Pass`
- extra daily diamond claim
- store discount
- badge VIP pemain
- `Clean Run` adalah jalur no-ads dengan dua model:
- unlock permanen
- otomatis aktif saat pemain punya `Rift VIP`
- keluarga bundle resmi:
- `Starter Burst` = diamond + `Portal Pass`
- `Clean Route Pack` = diamond + `Clean Run`
- `Rift Vault` = diamond + `Rift VIP` + `Clean Run`

### Loop Gameplay Yang Terkunci

- model attack: `melee + projectile`
- struktur run: endless, tetapi dibagi per `stage` atau `world segment`
- kemunculan boss: campuran `checkpoint` dan `world`
- fungsi portal: kadang pindah dunia, kadang hanya ubah ambient
- run memiliki `power-up sementara` dan `skill aktif`

### Baseline Dunia, Boss, Dan Naming

- roster `world` penuh masih konsep
- baseline run world yang sudah terasa benar:
- bukit atau gunung
- jurang
- ground naik turun
- arah visual ini sudah sejalan dengan screenshot game dan asset internal yang ada
- boss final masih konsep
- desain boss harus tetap `original`
- desain boss tidak boleh terlalu dekat ke copyright luar
- desain boss juga tidak boleh jatuh ke monster generik tanpa identitas
- naming style yang diinginkan: `brainrot-flavored original naming`
- arah naming:
- absurd
- aneh
- original sendiri
- tidak copy nama meme luar mentah
- tidak generik seperti nama monster placeholder

### World Roster Awal Yang Dikunci

- `Ridgefall Run`
- fungsi: baseline world utama
- ciri: bukit, jurang, ground naik turun, rumput cerah, portal ringan
- `Mistwire Hollow`
- fungsi: world kabut dan warning hazard
- ciri: kabut anomali, siluet gangguan, visibility lebih sempit
- `Portal Orchard`
- fungsi: world absurd cerah dengan portal liar
- ciri: warna hidup, anomali lebih ramai, shift ambient lebih sering

### Original Anomaly Roster V0

- `Wobbo Clack`
- kelas: `chaser`
- fungsi: mengejar pemain di lane dasar dengan gerakan aneh dan mudah dibaca
- `Nibnub Zap`
- kelas: `ranged`
- fungsi: menembak gangguan ringan dari jarak menengah
- `Glooper Thornjaw`
- kelas: `hazard`
- fungsi: memuntahkan obstacle atau duri anomali di lane
- `Murmur Coil`
- kelas: `portal hazard`
- fungsi: mengganggu ritme ground dan memicu ambient shift
- `Drumble Stack`
- kelas: `mini boss`
- fungsi: menahan lane sempit dan memaksa timing jump atau attack
- boss signature awal:
- `Borbok Portal Maw`
- kelas: `boss`
- fungsi: muncul di checkpoint atau segment world besar sebagai ancaman utama Phase 1
- arah rasa:
- lucu-seram
- absurd
- readable cepat
- tetap original dan tidak bentrok dengan IP luar

Kesimpulan arah:

- Anomaly Rush harus dibaca sebagai `family-friendly absurd runner`
- ancaman tetap ada, tetapi level ancamannya ringan
- lucu, aneh, dan ganggu lebih penting daripada gelap, brutal, atau seram berat
- monetisasi harus terasa seperti `reward unlock`, bukan checkout generik

## Konsep Inti Game

Anomaly Rush adalah game `2D endless side runner` dari kiri ke kanan.

Pemain:

- berlari terus ke kanan
- melompat
- menyerang dengan `melee` dan `projectile`
- menghindari rintangan
- melawan atau menghindari makhluk anomali
- mengumpulkan `coins` dan `diamond`
- memakai `power-up sementara`
- memakai `skill aktif`

Progress utama:

- `coins` dipakai untuk upgrade dasar dan skin umum
- `diamond` menjadi mata uang premium utama
- resource dipakai untuk upgrade skill
- run tetap endless, tetapi dibagi per `stage` atau `world segment`
- portal kadang membawa pemain ke dunia baru, kadang hanya mengubah ambient
- `boss` muncul lewat campuran checkpoint dan world progression

## Fantasi Pemain

Fantasi inti yang harus terasa:

- dikejar kekacauan anomali
- tetap gesit dan agresif
- masuk ke dunia acak yang tidak stabil
- survive cukup lama untuk kaya resource dan buka upgrade
- merasa bahwa setiap portal bisa membawa suasana baru

Web resmi harus menangkap rasa:

- cepat
- absurd
- penuh ancaman ringan
- arcade
- playful

Bukan rasa:

- fintech
- portal enterprise
- dashboard admin
- sci-fi steril

## Sumber Inspirasi

Inspirasi tonal datang dari kultur `brainrot absurd` seperti:

- `Tung Tung Sahur`
- `Ballerina Cappuccina`
- dan fenomena absurd internet lain yang sejenis

Tapi aturan brand-nya:

- ini hanya `tonal inspiration`
- jangan pakai karakter pihak ketiga secara mentah sebagai identitas game
- jangan pakai nama meme luar sebagai pusat brand publik
- jangan menjadikan web seperti halaman meme feed

Yang boleh diambil:

- rasa absurd
- bentuk aneh
- energi kacau
- kombinasi lucu dan ganggu
- sensasi dikejar ancaman yang tidak normal

Yang tidak boleh diambil:

- copy karakter terkenal milik tren luar
- visual yang terlalu dekat dengan tokoh meme tertentu
- naming yang membuat game terlihat bergantung pada trend sesaat

Kesimpulan:

Anomaly Rush harus punya `anomali original sendiri`.

## Struktur Dunia Dan Encounter

Loop dunia yang cocok:

- run dimulai di satu lane dunia
- pemain masuk portal
- ambient dunia bisa berubah
- kadang dunia penuh ikut berubah
- jenis anomali dan hazard berubah
- ritme level ikut berubah

Jenis variasi yang bisa dipakai:

- dunia bukit atau gunung dengan jurang dan ground naik turun sebagai baseline yang sudah cocok
- dunia berkabut
- dunia malam neon
- dunia hutan rusak
- dunia langit pecah
- dunia portal liar

Variasi ancaman:

- anomaly chaser
- obstacle absurd
- warning zone
- falling hazard
- mini boss
- boss besar di checkpoint tertentu

Catatan:

- boss identity masih belum dikunci bentuk finalnya
- batas desain boss harus `original`, `tidak terlalu dekat ke IP luar`, dan `tidak generik`

## Pilar Identitas Visual

Anomaly Rush sebaiknya dibangun di empat pilar:

1. `Portal instability`
2. `Anomaly silhouettes`
3. `Arcade motion`
4. `Reward chase`

Terjemahan visualnya:

- portal = cahaya, distorsi, vortex, ring energi
- anomaly = siluet unik, bentuk lucu-seram, proporsi aneh
- arcade motion = garis gerak, parallax, warning flash, bounce
- reward chase = coin, diamond, progress, unlock, skin

## Arah Web Resmi

Web resmi tidak perlu menampilkan gameplay penuh.

Web harus menjadi:

- portal resmi game
- pusat update
- jalur top-up resmi
- pintu ke dashboard pemain
- ekstensi universe game

Web harus terasa seperti:

- pemain sedang berdiri di depan portal dunia anomali
- semua section adalah bagian dari dunia game
- top-up terasa sebagai unlock atau power-up resmi

## Rekomendasi Visual Web

### 1. Hero harus memakai portal sebagai bahasa utama

Yang paling cocok:

- portal besar sebagai anchor visual hero
- ring energi atau vortex tipis yang bergerak pelan
- silhouette anomali kecil di background
- ambient layer yang memberi rasa dunia hidup

Yang tidak cocok:

- hero static seperti poster promo biasa
- hanya pakai background landscape tanpa ancaman

### 2. Tambahkan anomaly presence, bukan karakter penuh di mana-mana

Yang disarankan:

- silhouette anomaly kecil di pinggir panel
- eye glow atau shape aneh di background section
- warning emblem atau stamp anomaly
- portal crack sebagai divider atau ornament

Yang harus dihindari:

- memenuhi halaman dengan karakter besar yang ganggu CTA
- karakter random tanpa fungsi visual

### 3. Motion harus terasa hidup tapi ringan

Animasi yang cocok untuk web:

- portal pulse lambat
- parallax layer bergerak halus
- card reveal dengan rise pendek
- icon hover dengan sedikit tilt atau lift
- warning pulse untuk event, boss, atau limited-time update
- ticker atau strip kecil untuk `anomaly alert`

Animasi yang tidak cocok:

- micro-animation berlebihan di semua elemen
- bounce terus-menerus
- animasi berat yang membuat halaman terasa murahan

### 4. Top-up harus diterjemahkan sebagai power unlock

Top-up page jangan terasa seperti checkout polos.

Yang lebih cocok:

- paket top-up dipresentasikan seperti loadout atau energy pack
- subscription dipresentasikan seperti pass atau boost
- no-ads dipresentasikan sebagai clean run / uninterrupted run
- skin dan skill upgrade dipresentasikan sebagai unlock path

### 5. Dashboard bisa memakai rasa profile runner

Yang cocok untuk dashboard:

- avatar pemain
- status UID
- coin dan diamond summary
- run stat ringkas
- unlock progress
- riwayat purchase sebagai log perjalanan

## Rekomendasi Implementasi Web Yang Paling Masuk Akal Sekarang

Urutan implementasi terbaik:

1. Tambahkan `ambient anomaly layer` di hero landing.
2. Tambahkan `portal pulse` halus di background hero.
3. Buat satu `anomaly alert strip` untuk event, update, atau boss warning.
4. Tambahkan `coin` dan `diamond` motif kecil pada top-up atau dashboard.
5. Buat kategori store yang terasa seperti `skin`, `boost`, `subscription`, dan `no ads`.
6. Siapkan satu set `original anomaly silhouettes` untuk dekorasi web.

## Rekomendasi Asset

Asset yang paling perlu dibuat:

- 3 sampai 5 siluet anomaly original
- 2 sampai 3 portal ring variation
- icon coin dan diamond yang konsisten
- boss warning badge
- anomaly stamp / hazard icon set

Prioritas asset:

1. portal
2. anomaly silhouette
3. reward icon
4. boss alert badge

## Web Asset System V1

- warna portal utama: `ungu-neon`
- warna portal sekunder: `cyan-aqua`
- warna reward `coin`: `emas klasik`
- warna reward `diamond`: `cyan terang`
- frame card utama: `border gelap + aksen emas`
- badge warning utama: `kuning-emas`
- badge anomaly sekunder: `ungu anomaly`
- silhouette anomaly:
- bentuk 2D pekat
- readable cepat
- boleh punya mata glow atau cutout sederhana
- jangan semi-detail berat
- bahasa visual web:
- surface flat
- border tegas
- ambient hidup
- aksen warna hanya di elemen penting

## Aturan Desain Supaya Tetap Kuat

- portal dan ancaman harus jadi bahasa visual utama
- social, payment, dan legal tetap sekunder
- absurd boleh, tapi harus tetap terbaca
- lucu-seram lebih kuat daripada horror gelap penuh

## Input Keputusan Yang Masih Dibutuhkan

Dokumen ini sudah cukup untuk arah.

Dokumen ini belum cukup untuk eksekusi penuh.

Input yang masih wajib dikunci:

### 1. Identitas Produk

- nama pendek resmi game yang akan selalu dipakai di web
- tagline final yang akan dipakai konsisten di hero, metadata, dan store surface
- intensitas tone final antara `playful absurd`, `chaotic absurd`, dan `spooky playful`
- apakah host `anomaly-rush.wonderhostword.com` benar-benar domain final publik atau hanya host sementara

### 2. Loop Gameplay Yang Harus Konsisten

- apakah ada companion system
- bagaimana perbedaan fungsi `melee`, `projectile`, `power-up`, dan `skill aktif`
- apakah semua world punya boss sendiri atau ada boss yang dipakai lintas world

### 3. Sistem Progress Dan Ekonomi

- apakah `diamond` dipakai juga untuk skin premium, revive, atau item utilitas lain
- apakah `skin` hanya kosmetik atau memberi modifier ringan
- apakah `upgrade skill` permanen atau hanya per season
- batas benefit `monthly pass`
- batas benefit `VIP pass`
- relasi antara `monthly pass`, `VIP pass`, dan `no ads`

### 4. Struktur Store Dan Monetisasi Web

- kategori store final yang akan dipakai di web
- urutan kategori prioritas di halaman top-up
- nama komersial untuk `monthly pass`
- nama komersial untuk `VIP pass`
- apakah ada pass musiman
- apakah ada bundle `skin + diamond + no ads`

Kategori minimum yang perlu dikunci:

- `diamond packs`
- `monthly pass`
- `VIP pass`
- `no ads`
- `starter or boost bundles`

### 5. Dunia Dan Anomali Original

- daftar 3 sampai 7 dunia utama
- roster final selain baseline bukit atau gunung dengan jurang
- daftar 5 sampai 10 anomaly original awal
- kelas anomaly: `chaser`, `hazard`, `ranged`, `mini boss`, `boss`
- daftar nama anomaly original awal yang sudah terasa brainrot tetapi tetap original
- satu boss signature untuk kebutuhan hero dan alert visual

Set minimum yang dibutuhkan untuk web:

- 3 silhouette anomaly
- 1 boss silhouette
- 2 portal variation
- 1 hazard icon family

### 6. Brand Guardrail

- hal yang wajib dihindari agar tidak terlalu dekat dengan meme luar
- batas humor agar tidak jadi web parody
- batas horror agar tidak bentrok dengan target umur
- kata-kata yang boleh dipakai di brand copy
- kata-kata yang tidak boleh dipakai di brand copy
- batas naming agar tetap `brainrot-like` tetapi tetap original

### 7. Web Direction Yang Masih Harus Dikunci

- urutan CTA utama landing
- isi `anomaly alert strip`
- apakah hero lebih menonjolkan `update`, `top-up`, atau `event`
- apakah dashboard menampilkan `coin` dan `diamond` langsung
- apakah top-up page menampilkan motif `unlock path`
- apakah support/legal page tetap netral atau ikut sedikit world flavor

### 8. Asset Dan Sistem Visual

- warna portal utama
- warna coin
- warna diamond
- bentuk warning badge
- bentuk frame card yang paling khas untuk Anomaly Rush
- apakah silhouette anomaly 2D hitam pekat atau semi-detail

Sistem asset minimum:

- portal ring pack
- anomaly silhouette pack
- reward icon pack
- alert and hazard badge pack

### 9. Copywriting System

- bahasa brand utama: `Indonesia`, `English`, atau dual sejak awal
- istilah resmi untuk `top-up`, `subscription`, `no ads`, `skin`, dan `boost`
- istilah resmi untuk status order
- istilah resmi untuk event alert dan boss warning
- gaya headline: pendek agresif atau pendek absurd

### 10. Operasional Dan Legal

- entitas legal final
- market aktif saat launch
- payment methods yang benar-benar aktif
- refund stance final
- support email atau channel final
- jam layanan
- guest checkout on atau off
- UID verified wajib atau tidak

## Keputusan Minimum Supaya Eksekusi Web Tidak Generik

Kalau hanya mau mengunci minimum yang paling berpengaruh, yang harus ada dulu:

1. tagline brand (dikunci: "Official top-up portal for Anomaly Rush — get diamonds, coins, skins, and subscription passes.")
2. fungsi `coins` dan `diamond`
3. kategori store final (dikunci: 4 produk saja — diamond packs, coins, skins, subscription)
4. subscription benefit
5. `no ads` model
6. 3 dunia utama
7. 5 anomaly original awal
8. 1 boss signature
9. warna portal utama
10. voice copy utama

## Status Kesiapan

Status saat ini:

- arah konsep: cukup
- arah atmosfer: cukup
- arah web visual: cukup
- spesifikasi eksekusi penuh: belum cukup
- kebutuhan keputusan owner atau product: masih banyak
- web harus mendukung trust dan transaksi, jadi jangan terlalu chaotic

## Keputusan Penting

Ke depan, kalau ada benturan desain:

1. identitas game menang atas template portal generik
2. portal dan anomaly tone menang atas estetika fintech
3. original anomaly design menang atas copy karakter meme luar
4. CTA, readability, dan trust tetap tidak boleh dikorbankan

## Dampak Ke Web Saat Ini

Landing yang sudah ada sekarang masih baru menangkap:

- portal
- dunia warna-warni
- rasa arcade ringan

Yang masih belum cukup kuat:

- presence anomaly
- boss or warning language
- reward economy language
- original creature identity

## Batch Lock 2026-03-27

Keputusan yang sekarang dianggap cukup kuat untuk eksekusi web:

- taxonomy store sudah dikunci ke `diamond packs`, `Portal Pass`, `Rift VIP`, `Clean Run`, dan `Portal Bundles`
- nama produk utama sudah dikunci supaya top-up page tidak lagi memakai label generik
- tiga world awal sudah dikunci sebagai fondasi surface web dan gameplay direction
- lima anomaly original awal plus satu boss signature sudah dikunci sebagai source of truth visual awal
- asset system dasar sudah dikunci: portal ungu-cyan, reward emas-cyan, frame border gelap dengan aksen emas, warning badge kuning

Artinya arah berikutnya untuk web sudah jelas:

- perkuat `anomaly identity`
- perkuat `portal progression`
- perkuat `resource / unlock fantasy`

# Official Game Portal Benchmark

Tanggal analisis: 2026-04-11

## Status

Dokumen ini adalah benchmark aktif untuk arah visual, IA, trust pattern, dan top-up surface Anomaly Rush.

Dokumen ini menggantikan dan menyupersesi:

- `docs/mobile-game-web-topup-reference-analysis.md`
- `docs/official-strategy-game-site-benchmark-2026-03-28.md`
- `docs/the-ants-similar-portal-reference-2026-03-15.md`

## Metode

- audit langsung ke 12 situs target yang diberikan
- inspeksi desktop dan mobile via browser automation
- pembacaan nav, heading, CTA, hierarchy visual, trust cue, dan commerce entry
- fokus pada pola yang relevan untuk `official game portal + direct top-up portal`

## Sumber Yang Diaudit

- https://www.eggyparty.com/
- https://www.stumbleguys.com/id
- https://pmitoys.com/where-to-buy/stumble-guys-stores/
- https://kiosgamer.co.id/
- https://supercell.com/en/
- https://www.centurygames.com/
- https://roglobal.com/
- https://www.lilith.com/
- https://www.king.com/game/candycrush
- https://37games.com/
- https://www.monopolygo.com/
- https://pudgy.party/
- https://www.bombergrounds.com/
- https://animalroyale.com/
- https://gangbeasts.game/
- https://www.rubberbandits.game/
- https://www.rumbleclub.gg/
- https://playpkxd.com/
- https://theants.allstarunion.com/en

## Keputusan Arah

Anomaly Rush tidak boleh bergerak ke arah:

- publisher corporate shell
- fantasy realism gelap ala `Kuro Games`
- landing netral generik ala situs perusahaan
- pure commerce utilitarian ala `Kiosgamer` untuk homepage utama

Anomaly Rush harus bergerak ke arah:

- `official live-game portal`
- `playful arcade-commerce hybrid`
- `mobile-first game website`
- `top-up resmi yang jelas, aman, dan terikat akun`

Rumus arah yang dipakai:

- struktur portal: `The Ants` + `Ragnarok Origin`
- visual playful premium: `Eggy Party` + `Stumble Guys` + `MONOPOLY GO!`
- trust dan transaksi: `Kiosgamer`
- editorial restraint dan polish: `Supercell` + `King`

## Ranking Referensi

### Paling Relevan Untuk Anomaly Rush

1. `The Ants`
2. `Eggy Party`
3. `Stumble Guys`
4. `Kiosgamer`
5. `MONOPOLY GO!`
6. `Ragnarok Origin`

### Relevan Sebagai Referensi Sekunder

1. `Supercell`
2. `King / Candy Crush`
3. `Century Games`

### Bukan Arah Utama Untuk Ditiru

1. `Kuro Games`
2. `Lilith`
3. `37GAMES`

## Audit Per Situs

### 1. The Ants

Peran:

- benchmark utama untuk information architecture portal resmi

Yang terlihat jelas:

- nav primer: `Homepage`, `Benefits`, `Top-up`, `Creator Camp`, `Information`, `Download`
- homepage menaruh update aktif, taxonomy game content, `Top-up`, dan `Redeem`
- commerce hidup di dalam ekosistem portal, bukan diisolasi total

Yang diambil:

- `Top-up` wajib jadi item nav primer
- `Information / Update` wajib terlihat jelas, tidak ditanam
- homepage harus terasa seperti portal aktif dengan live ops

Yang tidak dibawa mentah:

- kepadatan shortcut kecil
- ornament terlalu ramai

### 2. Eggy Party

Peran:

- benchmark visual utama untuk mood `playful`, `bright`, `cute`, dan `commercially alive`

Yang terlihat jelas:

- hero kuning terang dengan mascot besar dan headline masif
- nav primer: `HOME`, `ANNOUNCEMENT`, `TUTORIAL`, `MEDIA`, `TOP-UP`, `MERCH`, `FAMILY`
- social icon dan language switch ditempatkan rapi di header
- `TOP-UP` muncul setara dengan surface konten lain

Yang diambil:

- warna cerah agresif
- mascot dan motion cue yang dominan
- CTA store badges langsung di hero
- `top-up` tidak disembunyikan

Yang tidak dibawa mentah:

- kemiripan bentuk karakter atau komposisi visual yang terlalu dekat

### 3. Stumble Guys

Peran:

- benchmark untuk chunky CTA, headline tebal, dan retail-ready homepage

Yang terlihat jelas:

- header kuning-oranye tebal dengan nav `Mainkan`, `Toko`, `Pembuat Konten`, `Info & Tips`
- tombol utama besar dengan outline hitam tebal
- homepage memadukan `play`, `shop`, `tips`, `live`, `community`, dan promo merchandise

Yang diambil:

- button style yang tebal dan terasa fisik
- tipografi display dengan outline atau shadow tegas
- layout yang tidak takut ramai selama hierarchy jelas

Yang tidak dibawa mentah:

- kepadatan promo retail yang bisa menggeser fokus top-up resmi

### 4. Kiosgamer

Peran:

- benchmark utama untuk halaman top-up dan trust cue transaksi

Yang terlihat jelas:

- positioning sangat tegas sebagai `Layanan top up resmi`
- game picker besar, promo event, dan flow bertahap ke login atau player ID
- trust signal jelas: official, promo, murah, proses instan

Yang diambil:

- panel trust di area atas top-up page
- step flow yang jelas dan pendek
- visual game picker yang mudah dipindai
- surface promo yang langsung relevan ke transaksi

Yang tidak dibawa mentah:

- tampilan homepage yang terlalu utilitarian
- dominasi layout marketplace di seluruh portal

### 5. MONOPOLY GO!

Peran:

- benchmark untuk `reward code`, login visibility, dan playful world map framing

Yang terlihat jelas:

- login selalu tampak di kanan atas
- nav inti sangat pendek: `HOME`, `NEWS`, `REWARD CODES`
- hero memakai world map isometrik, bukan banner datar
- app badges tetap terlihat kuat di fold pertama

Yang diambil:

- jalur `reward / redeem` sebagai surface primer yang jelas
- login visible sejak awal
- homepage terasa seperti dunia bermain, bukan hanya poster

Yang tidak dibawa mentah:

- side rail kiri sebagai pola utama desktop

### 6. Ragnarok Origin

Peran:

- benchmark untuk official portal fantasy yang tetap menonjolkan `Top-up`, `Login`, dan `Download`

Yang terlihat jelas:

- nav `Home`, `Community`, `News`, `Support`, `LOGIN`
- hero world-building besar dengan badges download dan tombol `Top-Up`
- visual portal menyatukan kelas, komunitas, konten, dan commerce

Yang diambil:

- kombinasi `hero + login + top-up + app badges`
- penempatan `community` sebagai item yang jelas tapi bukan fokus tunggal

Yang tidak dibawa mentah:

- palet fantasy biru gelap sebagai baseline visual utama

### 7. Supercell

Peran:

- benchmark sekunder untuk polish, restraint, dan content governance

Yang terlihat jelas:

- header minim, rapi, dan masterbrand kuat
- halaman lebih editorial dan korporat daripada top-up-first

Yang diambil:

- disiplin hierarchy
- card spacing yang bersih
- rasa polished dan sengaja

Yang tidak dibawa mentah:

- monochrome corporate feel
- struktur korporat multi-game sebagai arah portal utama

### 8. King / Candy Crush

Peran:

- benchmark sekunder untuk playful brand typography dan transisi dari hero ke community

Yang terlihat jelas:

- brand font khas, warna pastel, dan surface komunitas yang nyata
- homepage mendorong `competitions` dan `community`, bukan checkout

Yang diambil:

- display type yang khas
- transisi dari hero ke social proof dan community

Yang tidak dibawa mentah:

- rasa casual puzzle pastel sebagai identitas inti

### 9. Century Games

Peran:

- benchmark sekunder untuk corporate trust yang masih memakai ilustrasi ramah

Yang terlihat jelas:

- hero ilustratif lembut dengan nav korporat minim

Yang diambil:

- trust tone yang bersih

Yang tidak dibawa mentah:

- mood korporat halus yang terlalu aman untuk Anomaly Rush

### 10. Lilith

Peran:

- benchmark portofolio publisher, bukan benchmark visual utama

Yang terlihat jelas:

- slider game besar, nav korporat, banyak key art

Yang diambil:

- kekuatan key art dan roster game

Yang tidak dibawa mentah:

- rasa publisher showroom

### 11. Kuro Games

Peran:

- benchmark atmosferik untuk kualitas key visual, bukan untuk tone produk ini

Yang terlihat jelas:

- hero sinematik, sunyi, realistis, dan moody

Yang diambil:

- kualitas matte painting dan komposisi hero

Yang tidak dibawa mentah:

- tone suram
- realism berat
- minimnya commerce visibility

### 12. 37GAMES

Peran:

- benchmark untuk publisher shell yang harus dihindari sebagai arah utama

Yang terlihat jelas:

- visual global publisher dengan fokus brand korporat

Yang diambil:

- tidak ada yang perlu dijadikan dasar visual utama

Yang tidak dibawa mentah:

- landing yang terasa seperti perusahaan, bukan portal game hidup

## Pola Yang Berulang Dan Harus Diadopsi

### 1. Nav Pendek, Tetapi Keras

Situs yang paling efektif selalu membuat jalur inti mudah terbaca:

- `Home`
- `News / Information / Update`
- `Top-up / Store / Reward Codes`
- `Login / Account`
- `Community / Creator / Support`

Implikasi:

- Anomaly Rush tidak boleh punya nav generik
- `Top Up` harus primer
- `Update` harus primer
- `Login / Dashboard` harus primer

### 2. Hero Harus Menjual Dunia Game

Hero yang kuat selalu memakai:

- key art karakter atau world-building
- CTA utama yang sedikit
- badge store atau aksi yang langsung relevan

Implikasi:

- homepage Anomaly Rush harus memakai asset game asli dan parallax yang terasa hidup
- hindari hero berbasis card SaaS

### 3. Commerce Tidak Disamarkan

Portal yang paling jelas justru menampilkan:

- `Top-up`
- `Reward Codes`
- `Store`
- `Login`

Implikasi:

- jangan sembunyikan lane transaksi
- jangan letakkan top-up sebagai CTA kecil di bawah

### 4. Trust Diletakkan Di Area Awal

Pattern yang kuat:

- official badge
- login state
- reward code / redeem resmi
- support / help yang nyata

Implikasi:

- top-up page Anomaly Rush butuh panel trust dan step jelas di fold awal

### 5. Mobile Tidak Mengorbankan Aksi Utama

Di mobile, situs yang efektif tetap menjaga:

- burger menu yang ringkas
- logo jelas
- login atau top action yang tetap tampak

Implikasi:

- `Top Up` dan `Login` tidak boleh hilang dari mobile header

## Pola Yang Harus Ditolak

- homepage putih netral dengan grid card biasa
- top-up page yang terasa fintech
- corporate publisher shell sebagai wajah utama game
- CTA kecil dan tipis tanpa berat visual
- warna kusam atau gelap realistis sebagai identitas global portal
- nav berisi item placeholder yang tidak punya surface nyata

## Turunan Langsung Ke Repo Ini

### Landing

- hero visual harus lebih dekat ke `Eggy Party` dan `Stumble Guys` dibanding `Supercell`
- header harus tetap ringan seperti portal game, bukan dashboard
- update board harus dekat area atas seperti `The Ants`
- CTA inti cukup `Top Up` dan `Masuk`
- social/community tetap sekunder

### Top-up

- structure mengikuti disiplin `Kiosgamer`
- trust cue harus muncul sebelum daftar paket
- account dan `UID verified` wajib terbaca instan
- promo atau bundle boleh muncul, tetapi harus tetap resmi dan singkat

### Update

- update harus terasa seperti live ops surface aktif
- card update harus mudah dipindai dan tidak tenggelam di bawah hero panjang

### Dashboard

- dashboard tetap utilitarian
- jangan bocor ke landing
- account state, order state, dan currency state harus sangat jelas

## Final Direction

Benchmark aktif untuk Anomaly Rush adalah:

- `The Ants` untuk IA portal
- `Eggy Party` untuk visual cheerful premium
- `Stumble Guys` untuk CTA dan energi komersial
- `Kiosgamer` untuk trust flow top-up
- `MONOPOLY GO!` untuk reward-code visibility dan login clarity
- `Ragnarok Origin` untuk penggabungan hero, download, top-up, dan community

Formula final:

- `playful arcade worldbuilding`
- `official live portal`
- `visible top-up lane`
- `clear login state`
- `mobile-first`
- `chunky CTA`

Yang wajib dijaga:

- tetap original terhadap asset dan brand Anomaly Rush
- tetap patuh pada source visual game asli di `docs/assets/game-screenshots`
- tetap patuh pada visual baseline terkunci di `AGENTS.md`

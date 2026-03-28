# Official Strategy Game Site Benchmark

Tanggal analisis: 2026-03-28

## Tujuan

Dokumen ini menganalisis lima website resmi game strategi yang diajukan sebagai referensi:

- Rise of Kingdoms
- Myths of Moonrise
- Empires of the Undergrowth
- Whiteout Survival
- Clash of Clans

Analisis dibaca terhadap benchmark utama:

- The Ants official portal

Fokus audit:

- layout dan information architecture
- posisi fitur news, redeem, top up, download, dan community
- kualitas visual dan kedalaman world-building
- implikasi langsung untuk portal Anomaly Rush

## Baseline: The Ants

Link:

- https://theants.allstarunion.com/en
- https://theants.allstarunion.com/en/convert

Pola inti yang membuat The Ants relevan:

- navigasi utama menaruh `Homepage`, `Benefits`, `Top-up`, `Information`, dan `Download` pada level primer
- redeem code punya halaman sendiri dengan flow `login -> pilih server -> bind karakter -> redeem`
- homepage memadukan `news announcement`, taxonomy materi game, creator program, social links, dan shortcut top-up/redeem dalam satu ekosistem resmi
- update terbaru masih terlihat aktif, misalnya maintenance notice bertanggal `2026-02-02`, `2026-01-19`, dan `2026-01-05`

Kesimpulan baseline:

- The Ants bukan sekadar promo landing
- The Ants adalah `official portal + live ops surface + commerce entry`
- referensi yang paling mirip harus mampu menahan tiga hal sekaligus: brand, content, transaksi

## Ringkasan Penilaian

Urutan kemiripan terhadap The Ants:

1. `Myths of Moonrise`
2. `Rise of Kingdoms`
3. `Whiteout Survival`
4. `Clash of Clans`
5. `Empires of the Undergrowth`

Alasan singkat:

- `Myths of Moonrise` paling dekat karena struktur portal dan monetization surface hampir identik.
- `Rise of Kingdoms` kuat sebagai portal resmi aktif, tetapi fokusnya lebih lebar ke IP showcase, creator, dan PC distribution.
- `Whiteout Survival` kuat pada multilingual acquisition hub dan news, tetapi bukti public redeem/top-up di surface utama lebih lemah.
- `Clash of Clans` sangat matang secara editorial, tetapi bukan acuan untuk official web top-up.
- `Empires of the Undergrowth` paling kuat untuk atmosfer semut, paling lemah untuk pola portal live-service mobile.

## Audit Per Situs

### 1. Myths of Moonrise

Link:

- https://myths.allstarunion.com/en
- https://shadow-wheel.myths.allstarunion.com/

Temuan:

- situs utama menaruh `Homepage`, `News`, `Hero Intro`, `Game Features`, `Redeem`, `Charge`, dan `Download`
- bahasa dan struktur regional sangat mirip dengan The Ants karena masih dalam keluarga publisher yang sama
- surface event resmi tetap mengikat user ke `official website top up`, login harian, share sosial, dan pembelian pack resmi
- event page tetap memuat `Game World Intro`, `Gameplay Intro`, dan `Character Intro`, jadi monetization tidak dipisah total dari lore

Arti:

- ini referensi paling dekat untuk kombinasi `portal resmi + redeem + top up + event live ops`
- Myths menunjukkan bahwa CTA komersial bisa hidup berdampingan dengan news dan lore tanpa mengubah situs menjadi toko penuh

Yang layak diambil:

- redeem dan charge sebagai surface resmi, bukan link tersembunyi
- event microsite yang tetap kembali ke portal utama
- jalur `news -> feature -> redeem/top up` yang ringkas

Yang tidak perlu ditiru mentah:

- kemiripan struktur yang terlalu dekat akan membuat portal terasa turunan dari game publisher lain

### 2. Rise of Kingdoms

Link:

- https://rok.lilith.com/
- https://rok-jp.lilith.com/

Temuan:

- versi Jepang menampilkan menu `Top`, `System`, `Characters`, `News`, `Video`, `FAQ`, `Official Creator`, dan `CDKey`
- di area hero ada jalur distribusi besar ke `App Store`, `Google Play`, `PC client`, dan `official charge center`
- homepage mendorong tiga lapisan konten sekaligus: promosi PC version, hero roster, dan penjelasan sistem permainan
- charge center diberi posisi komersial kuat dengan bonus resmi sampai `9.9%`
- social/community resmi seperti `X`, `Discord`, dan `YouTube` dipasang sebagai ekstensi natural dari portal

Arti:

- Rise of Kingdoms adalah contoh portal yang jauh lebih rapi dan sistematis dibanding The Ants
- situs ini memperlakukan web sebagai `brand hub + content encyclopedia + download center + recharge entry`
- kesamaannya dengan The Ants ada pada kepadatan surface resmi, bukan pada dekorasi visual

Yang layak diambil:

- character/faction showcase sebagai alasan user kembali ke website
- news, FAQ, creator, dan recharge dipisah jelas
- promosi PC/web benefit bisa diberi porsi besar jika memang ada produk nyata di belakangnya

Yang tidak perlu ditiru mentah:

- breadth kontennya terlalu besar untuk repo ini jika backend dan operasional content belum siap

### 3. Whiteout Survival

Link:

- https://whiteoutsurvival.centurygames.com/

Temuan:

- situs resmi ini adalah SPA multilingual; hasil inspeksi live HTML dan bundle menunjukkan route dan label untuk `Home`, `News`, `Hero Preview`, dan `Downloads`
- konfigurasi situs memuat banyak locale, termasuk `en`, `id`, `ja`, `ko`, `fr`, `es`, `pt`, `th`, `tr`, `pl`, `zh_cn`, dan `zh_tw`
- pola ini menandakan fokus kuat pada akuisisi global, editorial news, preview karakter, dan distribusi lintas negara
- tidak ada bukti publik yang sama kuatnya dengan The Ants untuk redeem atau top-up sebagai item navigasi primer pada surface utama yang saya audit

Arti:

- Whiteout Survival berguna sebagai benchmark untuk `globalized landing architecture`
- Whiteout lebih dekat ke `marketing portal with live content` daripada `top-up-first official portal`

Yang layak diambil:

- arsitektur locale yang disiplin
- pemisahan `Home`, `News`, dan `Hero Preview`
- landing yang tetap fokus pada akuisisi tanpa kehilangan elemen update

Yang tidak perlu ditiru mentah:

- jika repo ini memang butuh top-up center resmi, pola Whiteout terlalu ringan di sisi commerce visibility

### 4. Clash of Clans

Link:

- https://supercell.com/en/games/clashofclans/
- https://supercell.com/en/games/clashofclans/blog/

Temuan:

- halaman game utama menaruh hero statement, store badges, news cards, social grid, dan video carousel dalam susunan yang sangat bersih
- news archive memperlihatkan cadence editorial yang aktif, misalnya posting `2026-03-24`, `2026-03-13`, `2026-03-07`, `2026-03-01`, dan `2026-02-23`
- konten dibagi tegas: homepage untuk brand + latest news, archive untuk editorial continuity
- tidak ada redeem atau top-up sebagai jalur primer pada surface game page yang diaudit

Arti:

- Clash of Clans adalah benchmark terbaik untuk `content governance`, bukan untuk `web top-up IA`
- ini contoh bagaimana news dibuat rapi, mudah dipindai, dan tetap berada di dalam identitas game

Yang layak diambil:

- standar editorial dan card hierarchy
- pemisahan homepage dengan news archive
- social dan video diletakkan setelah core message, bukan di atas CTA utama

Yang tidak perlu ditiru mentah:

- struktur korporat Supercell terlalu besar untuk satu-game portal independen

### 5. Empires of the Undergrowth

Link:

- https://www.eotugame.com/

Temuan:

- situs membuka dengan mailing list, Discord, Facebook Page, store links, deskripsi game, screenshot gallery, dan merchandise
- copy utama langsung menjelaskan loop koloni semut: gali sarang, kumpulkan makanan, besarkan brood, rebut wilayah, lawan predator
- estetika dan subject matter sangat kuat untuk dunia semut, tetapi fungsi portal live-service hampir tidak ada
- surface resminya lebih dekat ke `indie game showcase + community hub`

Arti:

- ini benchmark terbaik untuk atmosfer dunia serangga
- ini benchmark yang buruk untuk struktur top-up, redeem, atau live ops portal

Yang layak diambil:

- cara menjual fantasi inti game secara cepat dan konkret
- screenshot sebagai bukti visual, bukan dekorasi kosong

Yang tidak perlu ditiru mentah:

- minimnya pembagian halaman dan minimnya surface account/commerce

## Pola Yang Konsisten

Empat pola yang berulang di referensi yang paling berguna:

- `news` selalu terlihat jelas dan tidak disembunyikan jauh dari homepage
- `download` selalu dianggap aksi primer
- `character/hero/faction/world` dipakai untuk memperpanjang umur kunjungan, bukan hanya untuk dekorasi
- `community` dan legal/trust cue selalu hadir di layer bawah tetapi tetap jelas

Dua pola yang hanya muncul kuat pada benchmark yang paling dekat dengan The Ants:

- `redeem` sebagai jalur resmi yang nyata
- `top up / charge` sebagai bagian eksplisit dari ekosistem portal, bukan halaman asing

## Implikasi Untuk Anomaly Rush

Struktur yang paling masuk akal untuk repo ini:

- homepage tetap menjadi `official portal`, bukan dashboard
- `Top Up` harus tetap berada di navigasi primer
- `Update` atau `News` harus dekat dengan fold atas
- `Redeem` hanya layak dijadikan item primer jika flow backend memang nyata; jika belum, jadikan event/benefit surface terbatas
- `Lore / Unit / Feature` perlu diberi tempat tersendiri agar situs tidak terasa hanya sebagai kasir
- social links, legal, dan trust cue tetap sekunder tetapi wajib jelas

Campuran referensi yang sehat:

- `Myths of Moonrise` untuk struktur portal yang paling mirip dengan The Ants
- `Rise of Kingdoms` untuk disiplin konten, creator/program surface, dan pemisahan feature area
- `Clash of Clans` untuk cadence news dan kebersihan layout
- `Whiteout Survival` untuk multilingual routing global
- `Empires of the Undergrowth` hanya untuk world-building semut/koloni, bukan IA commerce

## Sumber

- The Ants portal: https://theants.allstarunion.com/en
- The Ants redeem page: https://theants.allstarunion.com/en/convert
- Myths of Moonrise: https://myths.allstarunion.com/en
- Myths of Moonrise event surface: https://shadow-wheel.myths.allstarunion.com/
- Rise of Kingdoms global: https://rok.lilith.com/
- Rise of Kingdoms Japan: https://rok-jp.lilith.com/
- Whiteout Survival official site: https://whiteoutsurvival.centurygames.com/
- Clash of Clans game page: https://supercell.com/en/games/clashofclans/
- Clash of Clans news archive: https://supercell.com/en/games/clashofclans/blog/
- Empires of the Undergrowth: https://www.eotugame.com/

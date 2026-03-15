# Landing Data Reference

Dokumen ini jadi acuan tetap untuk halaman beranda.

## Konteks Produk

Produk inti yang sedang dibangun bukan game baru.

Produk ini adalah:

- game mobile sudah ada
- web pendamping resmi untuk informasi game
- web top-up resmi untuk akun pemain

Peran halaman beranda:

- memberi identitas resmi game
- memberi jalur masuk ke update dan event
- memberi jalur masuk ke top-up center
- memberi jalur masuk ke login/dashboard pemain

Dokumen analisis referensi eksternal ada di:

- [docs/game-ui-screenshot-reference.md](/home/tayo/projects/web-anomaly-rush/docs/game-ui-screenshot-reference.md)
- [docs/mobile-game-web-topup-reference-analysis.md](/home/tayo/projects/web-anomaly-rush/docs/mobile-game-web-topup-reference-analysis.md)
- [docs/the-ants-similar-portal-reference-2026-03-15.md](/home/tayo/projects/web-anomaly-rush/docs/the-ants-similar-portal-reference-2026-03-15.md)

Dokumen backup snapshot data landing ada di:

- [docs/landing-data-backup-2026-03-14.md](/home/tayo/projects/web-anomaly-rush/docs/landing-data-backup-2026-03-14.md)

## Sumber Data Tunggal

Satu sumber data landing ada di:

- [public/js/landing-data.js](/home/tayo/projects/web-anomaly-rush/public/js/landing-data.js)

Aturan:

- Konten teks landing diubah dari file ini.
- Urutan section landing dikendalikan dari file ini.
- Asset visual landing harus direferensikan dari file ini.
- Jangan hardcode konten landing langsung di [public/index.html](/home/tayo/projects/web-anomaly-rush/public/index.html).

## Renderer

Renderer landing ada di:

- [public/js/landing.js](/home/tayo/projects/web-anomaly-rush/public/js/landing.js)

Fungsi renderer:

- membaca `window.landingData`
- merender hero
- merender feature showcase
- merender update board
- merender CTA dan footer
- merender cluster social/community sekunder bila ada di data

Renderer tidak boleh menjadi tempat penyimpanan isi konten.

## Aturan Asset

Asset landing aktif saat ini:

- [public/assets/landing1.png](/home/tayo/projects/web-anomaly-rush/public/assets/landing1.png)
- [public/assets/landing2.png](/home/tayo/projects/web-anomaly-rush/public/assets/landing2.png)

Aturan:

- badge store wajib pakai image URL resmi online, bukan icon font
- jangan clone badge store ke file lokal kalau tidak diperlukan
- platform aktif untuk landing saat ini hanya `Google Play` dan `App Store`
- jangan tambahkan `Windows` lagi tanpa keputusan desain baru
- asset visual landing utama tetap lokal untuk `landing1.png` dan `landing2.png`

## Struktur Data Utama

Field yang dipakai:

- `hub`
- `platforms`
- `heroSlides`
- `features`
- `updates`
- `systems`
- `cta`
- `footer`

Field tambahan yang boleh dipakai bila dibutuhkan:

- `socials`
- `trustHighlights`

Prinsip:

- `hub` hanya untuk label dan heading section landing
- `heroSlides` hanya untuk visual hero utama
- `heroSlides.panelLabel` dan `heroSlides.panelMeta` dipakai untuk panel pendukung di sisi hero
- `features` hanya untuk blok showcase visual
- `updates` hanya untuk board berita/notice
- `systems` hanya untuk ringkasan value proposition singkat
- `socials` hanya untuk channel resmi sekunder
- `trustHighlights` hanya untuk cue resmi seperti support, keamanan, atau official value, dan boleh diturunkan prioritas tampilnya

## Aturan Produk

- landing bukan dashboard akun
- landing bukan halaman top-up penuh
- landing adalah gerbang resmi ke informasi dan top-up
- top-up detail tetap berada di halaman terpisah
- history dan status akun tetap berada di dashboard
- CTA utama landing hanya `Top Up` dan `Masuk / Dashboard`
- social/community boleh tampil, tetapi harus sekunder
- update/news harus terlihat cukup dekat ke area atas halaman

## Aturan Referensi

- referensi visual utama wajib datang dari screenshot game asli
- referensi boleh dipakai untuk struktur dan pola
- referensi eksternal dipakai terutama untuk struktur, flow, dan prioritas halaman
- referensi tidak boleh dicopy visualnya mentah
- yang diambil adalah pola IA, flow, dan prioritas section
- acuan utama: hero visual, update board, top-up entry, support/trust cues
- acuan IA utama saat ini: `The Ants` dan `Last Land`
- acuan trust/commercial behavior: `Supercell Store` dan `EA FC Mobile Webstore`

## Larangan

- jangan menyimpan teks landing di CSS
- jangan menambah section baru langsung di HTML tanpa update data reference
- jangan pakai icon store dari Font Awesome atau library font lain
- jangan ganti badge online store ke SVG lokal tanpa alasan teknis yang jelas
- jangan menyebar data landing ke banyak file tanpa alasan teknis kuat
- jangan menjadikan social link sebagai isi utama hero
- jangan mencampur detail transaksi top-up penuh ke landing

## Tujuan Desain

Halaman ini harus tetap:

- visual-first
- sederhana
- terasa seperti portal game resmi
- mudah dipelihara dari satu sumber data

## Struktur Prioritas Landing

Urutan prioritas yang harus dijaga:

1. identitas game
2. CTA `Top Up` dan `Masuk / Dashboard`
3. update / notice ringkas
4. trust cue resmi
5. social/community sekunder

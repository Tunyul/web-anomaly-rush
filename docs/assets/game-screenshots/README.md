# Game Screenshots Reference

Simpan screenshot game mentah di folder ini.

Tujuan folder:

- referensi UI game asli
- referensi flow dan screen state
- bahan analisa untuk landing, top-up, dashboard, dan style guide

Aturan:

- pakai file asli screenshot bila memungkinkan
- jangan rename asal-asalan; pakai nama yang deskriptif
- kalau perlu, tambahkan prefix kategori
- audit folder ini dengan `npm run audit:media -- docs/assets/game-screenshots`
- kalau screenshot penuh teks UI, pakai `npm run audit:media -- docs/assets/game-screenshots --ocr`

Format nama yang disarankan:

- `menu-home-01.png`
- `menu-profile-01.png`
- `topup-screen-01.png`
- `settings-language-01.png`
- `battle-tutorial-01.png`

Kalau screenshot nanti benar-benar dipakai di website:

- pindahkan atau salin versi yang sudah dipilih ke `public/assets/`
- jangan langsung pakai semua screenshot mentah dari folder referensi ini

# Media Analysis Tooling

Tanggal catat: 2026-03-27

Dokumen ini mengunci jalur tool untuk analisa folder media dan debug browser di repo ini.

## Stack Yang Dipasang

Native system tools:

- `ImageMagick` via `identify`
- `ExifTool`
- `FFprobe` dari `FFmpeg`
- `Tesseract OCR` dengan bahasa `eng`, `ind`, dan `osd`

Node and MCP tools:

- `playwright-mcp`
- `chrome-devtools-mcp`

## Batas Pakai

Pakai tool yang tepat untuk objek yang tepat.

- folder screenshot, image mentah, video mentah: `doctor:media` dan `audit:media`
- halaman web yang sudah dirender: `audit:browser`
- inspeksi browser hidup, DOM, network, performance, console: `mcp:playwright` atau `mcp:chrome-devtools`

## Command Baku Repo

Validasi kesiapan tool:

- `npm run doctor:media`

Audit folder media:

- `npm run audit:media -- docs/assets/game-screenshots`
- `npm run audit:media -- docs/assets/game-screenshots --ocr`
- `npm run audit:media -- docs/assets/game-screenshots --ocr --ocr-limit 3`
- `npm run audit:media -- docs/assets/game-screenshots --json`

Audit browser render:

- `npm run audit:browser`
- `npm run audit:browser -- footer`
- `npm run audit:browser -- hero-title`

MCP browser:

- `npm run mcp:playwright -- --help`
- `npm run mcp:chrome-devtools -- --help`

## Output Yang Diharapkan

`doctor:media` mengembalikan:

- status binary system
- path binary
- versi tool
- status local MCP browser tools
- daftar bahasa OCR Tesseract

`audit:media` mengembalikan:

- jumlah file
- jumlah image, video, dan file lain
- total ukuran folder
- dimensi image paling dominan
- dimensi video paling dominan
- detail per file
- preview OCR untuk sample image jika `--ocr` aktif

## Workflow Yang Benar

1. simpan screenshot mentah di `docs/assets/game-screenshots`
2. jalankan `npm run doctor:media`
3. jalankan `npm run audit:media -- docs/assets/game-screenshots`
4. kalau screenshot banyak teks, jalankan lagi dengan `--ocr`
5. kalau yang dicek adalah halaman web hidup, pindah ke `audit:browser` atau MCP browser

## Catatan

- `audit:media` fokus pada folder media mentah, bukan DOM browser
- `mcp:playwright` dan `mcp:chrome-devtools` fokus pada browser hidup, bukan metadata file mentah
- jalur ini dipilih supaya analisa media ke depan tidak lagi bergantung pada command ad-hoc

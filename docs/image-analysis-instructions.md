# Image Analysis Instructions

## Capability Declaration

Model Santoso mendukung analisis gambar melalui:

- Clipboard paste (gambar dari clipboard)
- Direct image URL input
- File upload via bash tool

## Workflow Analisis Gambar

1. **Penerimaan Gambar**: Model menerima gambar via clipboard atau URL
2. **Analisis Konten**: Identifikasi elemen visual, teks, layout, komponen UI
3. **Output Format**: Deskripsikan temuan dalam Bahasa Indonesia sesuai style rules
4. **Korelasi dengan Codebase**: Hubungkan temuan visual dengan file sumber terkait

## Konfirmasi Multimodal

Sebelum melakukan analisis gambar:

- Verifikasi gambar diterima dengan benar
- Cek format dan ukuran gambar
- Jika gambar tidak terbaca, minta user untuk upload ulang atau provide URL

## Batasan

- Maksimum ukuran gambar: 20MB (20480 KB)
- Format didukung: PNG, JPEG, WebP, GIF, BMP
- Untuk screenshot/error, fokus pada pesan error dan konteks visual

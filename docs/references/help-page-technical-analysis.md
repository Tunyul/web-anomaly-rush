# Help Page Technical Analysis

**Tanggal Analisis**: 2026-05-17  
**File Terkait**: `public/help.html`, `public/css/features/help-page.css`, `public/js/features/info-page.js`

## 1. Arsitektur Umum

Halaman Help menggunakan pola **Info Page Layout v1** (`data-info-layout-version="2026-04-info-v1"`). Halaman ini bersifat statis secara struktur namun dinamis dalam konten berkat integrasi i18next dan API launch scope.

### Komponen Utama:

1.  **Portal Nav**: Navigasi utama yang sticky di bagian atas.
2.  **Hero Section**: Area visual dengan placeholder karakter (MC) dan ikon mengambang.
3.  **Grid Container**: Layout 2 kolom (Main Content + Sidebar) yang responsif.
4.  **Sidebar Sticky**: Panel navigasi cepat ke halaman legal/support lainnya.
5.  **Contact CTA**: Bagian penutup full-width untuk mengarahkan user ke support.
6.  **Shared Footer**: Footer minimalis yang konsisten antar halaman info.

## 2. Struktur HTML (`help.html`)

- **Class Body**: `info-page info-page--help with-portal-nav`.
- **Skeleton Pattern**: Hampir seluruh elemen menggunakan class `.skeleton` sebagai wireframe awal sebelum konten dari `i18n` atau API dimuat.
- **Data Attributes**: Menggunakan `data-info-page="help"` untuk identifikasi di JavaScript.

### Section Breakdown:

- **Hero**: Menggunakan `help-hero-layout` (grid 2 kolom: character zone & content zone).
- **Categories**: Grid kartu kategori bantuan dengan ikon FontAwesome.
- **Popular Articles**: List artikel dengan layout flexbox (icon - content - arrow).
- **Sidebar**: Berisi link statis ke `/support`, `/terms`, `/privacy`, dan `/refund`.

## 3. Styling & CSS (`help-page.css`)

- **Scroll Behavior**:
  - Menggunakan `help-page-scrollable` dengan `height: 100vh` dan `overflow-y: auto` untuk desktop agar navbar tetap fixed sementara konten scroll di bawahnya.
- **Sticky Sidebar**:
  - Sidebar menggunakan `position: sticky; top: 126px;` agar tetap terlihat saat user membaca konten panjang.
- **Wireframe/Skeleton**:
  - Menggunakan border dashed (`border: 2px dashed rgba(255, 255, 255, 0.3)`) untuk elemen yang belum terisi konten.
  - Animasi shimmer pada class `.skeleton` menggunakan gradient background.
- **Responsive**:
  - Pada `max-width: 1024px`, grid berubah menjadi 1 kolom dan sidebar pindah ke atas (order -1).
  - Pada mobile, hero section menumpuk vertikal.

## 4. Logika JavaScript (`info-page.js`)

Script ini adalah "otak" untuk semua halaman info (Help, Support, Terms, dll).

### Fitur Kunci:

1.  **i18n Integration**: Mengambil konten dari `i18next` berdasarkan key `info_pages.help`.
2.  **Dynamic Rendering**:
    - `renderQuickNav()`: Membuat navigasi internal jika ada data `quickNav`.
    - `renderDecisionMatrix()`: Merender tabel troubleshooting jika tersedia.
    - `renderFaq()`: Merender FAQ dan menyuntikkan JSON-LD schema untuk SEO.
3.  **Accordion Logic**:
    - Secara otomatis mengubah kartu info menjadi accordion pada tampilan mobile (`max-width: 720px`).
4.  **Launch Scope API**:
    - Fetch data dari `/api/v1/public/launch-scope` untuk menampilkan status layanan, metode pembayaran aktif, dan jam support secara real-time.
5.  **Language Sync**: Mendengarkan event `app:language-changed` untuk memperbarui konten tanpa reload halaman.

## 5. Pola Desain & UX

- **Visual Theme**: Konsisten dengan tema "Arcade Premium" (Fredoka/Nunito, warna #FFCC00 & #00AEEF).
- **Trust Signals**: Menampilkan status UID verification dan guest checkout dari API.
- **Accessibility**: Menggunakan semantic HTML (`nav`, `main`, `aside`, `section`) dan ARIA attributes pada accordion.

## 6. Catatan Implementasi

- **Placeholder Karakter**: Saat ini menggunakan `help-mc-character-placeholder` (kotak dashed). Di masa depan bisa diganti dengan asset WebGL atau gambar statis MC Anomaly Rush.
- **Floating Icons**: Menggunakan animasi CSS `floatHelp` untuk memberikan kesan "hidup" pada area hero.
- **No JS Fallback**: Karena menggunakan skeleton di HTML, halaman tetap memiliki struktur layout yang rapi meskipun JS gagal dimuat.

---

_Dokumen ini digunakan sebagai referensi standar untuk pengembangan halaman info lainnya (seperti Topup atau Update)._

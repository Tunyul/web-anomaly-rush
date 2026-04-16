# Rencana Perbaikan dan Peningkatan Kualitas Kode

Tanggal: 31 Maret 2026

## Tujuan

Dokumen ini merangkum area-area yang perlu segera diperbaiki dalam codebase untuk meningkatkan kualitas, stabilitas, dan kemudahan pemeliharaan (maintainability). Analisis ini didasarkan pada kondisi repositori saat ini, yang sudah memiliki fondasi backend, keamanan, dan strategi produk yang sangat baik.

Fokus utama perbaikan adalah pada **sisi frontend (JavaScript)** untuk menghilangkan duplikasi, menyederhanakan logika yang kompleks, dan memastikan konsistensi di seluruh halaman.

## Ringkasan Status Saat Ini

- **Kekuatan:** Arsitektur backend solid, strategi produk terdokumentasi dengan baik, dan langkah-langkah keamanan dasar (seperti yang tercatat di `solo-dev-maturity-execution-plan-2026-03-26.md`) sudah diimplementasikan.
- **Kelemahan:** Terdapat duplikasi kode yang signifikan pada logika navigasi frontend dan beberapa file menjadi terlalu besar (monolithic), sehingga sulit untuk dikelola.

## Rencana Perbaikan Berdasarkan Prioritas

### 1. Prioritas Utama: Konsolidasi Logika Navigasi

**Masalah:** Logika untuk mengelola navbar (menu mobile, efek scroll, status link aktif, dropdown bahasa) diduplikasi di dua file berbeda: `public/js/landing.js` dan `public/js/portal-nav.js`.

**Lokasi File:**

- `/home/tayo/projects/web-anomaly-rush/public/js/landing.js`
- `/home/tayo/projects/web-anomaly-rush/public/js/portal-nav.js`

**Dampak Negatif:**

- **Beban Pemeliharaan Tinggi:** Setiap perubahan pada navbar harus diterapkan di dua tempat, meningkatkan risiko inkonsistensi.
- **Potensi Bug:** Perbedaan kecil dalam implementasi di kedua file dapat menyebabkan perilaku yang tidak konsisten antar halaman.
- **Ukuran File Lebih Besar:** Menggandakan kode yang sama secara tidak perlu.

**Rekomendasi Perbaikan:**

1.  **Jadikan `portal-nav.js` sebagai satu-satunya sumber kebenaran (single source of truth)** untuk semua logika navigasi umum.
2.  **Pindahkan semua fungsionalitas umum** dari `landing.js` ke `portal-nav.js`, termasuk:
    - Logika untuk membuka/menutup menu mobile (`setMenuOpen`, `closeMobileMenu`).
    - Logika untuk mengubah tampilan navbar saat di-scroll (`scrolled`, `compact`).
    - Sinkronisasi link otentikasi (`syncAuthLink`).
    - Inisialisasi dropdown bahasa.
3.  **Hapus kode yang sama dari `landing.js`**. Biarkan `landing.js` hanya menangani logika yang **spesifik** untuk halaman landing, yaitu:
    - _Scroll-spy_: Logika yang secara otomatis menyorot link navigasi (`Home`, `Update`) saat pengguna menggulir halaman melewati section `heroSection` dan `hubSection`.
    - Pengelolaan _floating social rail_.

### 2. Prioritas Menengah: Refactor File `landing.js` yang Monolitik

**Masalah:** File `public/js/landing.js` saat ini memiliki lebih dari 1000 baris kode dan bertanggung jawab atas terlalu banyak hal: me-render semua section, logika slideshow hero, navigasi antar-section, dan manajemen state.

**Dampak Negatif:**

- **Sulit Dibaca dan Dipahami:** Membutuhkan waktu lama untuk melacak alur logika.
- **Rentan Error:** Perubahan di satu bagian dapat secara tidak sengaja merusak fungsionalitas di bagian lain.

**Rekomendasi Perbaikan:**

Pecah `landing.js` menjadi beberapa modul yang lebih kecil dan memiliki satu tanggung jawab (Single Responsibility Principle).

- **`hero-slider.js`**: Khusus mengelola state dan interaksi untuk slideshow di `heroSection` (logika `setHeroIndex`, `startHeroAutoplay`, dll.).
- **`landing-router.js`**: Mengelola logika navigasi dan scroll-to-section di halaman landing (logika `scrollToSection`, `resolveLandingPath`, dll.).
- **`landing-renderer.js`**: Berisi semua fungsi `render...()` untuk setiap section (`renderHeroSection`, `renderHubSection`, `renderCtaSection`).

### 3. Prioritas Rendah (Perbaikan Cepat)

#### a. Hapus Skrip Inline di `index.html`

**Masalah:** Terdapat blok `<script>` di dalam `public/index.html` yang bertujuan untuk mengatur status `active` pada link navigasi.

**Rekomendasi:** Hapus blok skrip inline tersebut. Logika ini sudah ditangani dengan lebih baik di dalam `landing.js` dan `portal-nav.js` setelah DOM dimuat, sehingga skrip inline ini menjadi berlebihan dan berisiko menimbulkan konflik.

#### b. Pindahkan String Teks ke File Lokalisasi

**Masalah:** Beberapa teks yang ditampilkan ke pengguna masih ditulis langsung (hardcoded) di dalam file JavaScript, contohnya di `getHeroNextStepCopy()` pada `landing.js`.

**Rekomendasi:** Pindahkan semua string tersebut ke file `public/locales/{en,id}/translation.json` dan gunakan `i18next.t()` untuk mengambilnya. Ini akan membuat semua teks konsisten dan mudah dikelola.

## Kesimpulan

Dengan menerapkan perbaikan ini, terutama konsolidasi logika navigasi, codebase frontend akan menjadi jauh lebih bersih, stabil, dan siap untuk pengembangan fitur selanjutnya. Ini akan mengurangi waktu yang dihabiskan untuk debugging dan mempermudah penambahan fungsionalitas baru di masa depan.

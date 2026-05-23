# VISUAL_IMPROVEMENTS.md

## 🎯 Tujuan Perbaikan Visual & UI/UX

Perbaiki tampilan visual, layout, komposisi, dan user experience (UI/UX) pada setiap halaman dashboard portal top-up. Fokus pada penyempurnaan estetika tanpa mengubah struktur inti (HTML, class, ID, data flow, dan logic JavaScript).

---

## 📋 Aturan Utama (MUST FOLLOW)

1. **JANGAN UBAH CORE STRUCTURE**
   - Pertahankan struktur HTML, class names, IDs, dan data flow.
   - Tidak mengubah logic JavaScript atau fungsi rendering.
   - Tetap menggunakan data yang sama dari API/Session.

2. **HANYA PERBAIKI VISUAL**
   - Spacing (padding, margin, gap).
   - Typography scale (font-size, line-height, font-weight).
   - Card hierarchy & alignment.
   - Grid/Flex ratios.
   - Border-radius, shadows, dan visual states (hover/active).
   - Responsive breakpoints.

3. **PANTAUU TEMA ARCADE**
   - Warna: `#FFCC00` (CTA), `#00AEEF` (Header), `#1F2937` (Dark Panel), `#FF5722` (Accent).
   - Font: Fredoka (Headings), Nunito (Body).
   - Bentuk: Rounded corners (capsules), chunky buttons, playful panels.
   - Assets: Gunakan `public/assets` secara eksklusif.

4. **LAYOUT 1 SCREEN**
   - Gunakan `height: 100vh` dan `overflow: hidden` pada body.
   - Tidak ada scroll halaman (page scroll).
   - Hanya scroll internal pada area yang membutuhkan (misal: activity list).

---

## 🚀 Strategi Eksekusi

Lakukan perbaikan secara berurutan per halaman:

1. **Dashboard** (Priority 1)
2. **Topup** (Priority 2)
3. **Orders** (Priority 3)
4. **Login/Register** (Priority 4)
5. **Help/Info** (Priority 5)

Setelah memperbaiki satu halaman, **verifikasi visual** sebelum pindah ke halaman berikutnya.

---

## 🎨 Fokus Perbaikan Per Halaman

### 1. Dashboard (`/dashboard`)

- **Hero Section:** Pastikan grid 3 kolom proporsional (Profile, Wallet, Activity).
- **Stats Cards:** Perbaiki visual hierarchy pada bottom section (Total Transaksi, Pengeluaran, Last Top Up).
- **Activity List:** Pastikan scroll internal bekerja baik tanpa memotong konten.
- **Transaction Items:** Kompak, rata kiri-kanan, status badge jelas.
- **Spacing:** Padatkan padding/margin agar muat di layar desktop (1440px) dan mobile.

### 2. Topup (`/topup`)

- **Product Grid:** Alignment grid card produk (gem bundles/starter packs).
- **CTA Buttons:** Sizing tombol "Top Up" dan "Buy" lebih chunky/playful.
- **Payment Form:** Input field spacing dan label alignment.
- **Skeleton/Loading:** Visual state loading yang lebih smooth.

### 3. Orders (`/orders`)

- **List Layout:** Perbaiki jarak antar item transaksi.
- **Status Badge:** Warna dan positioning badge (Success, Pending, Failed) lebih jelas.
- **Empty State:** Posisi dan typography saat belum ada order.
- **Pagination/Scroll:** Jika ada, pastikan tidak terpotong.

### 4. Login/Register (`/login`)

- **Form Centering:** Pastikan form berada di tengah secara vertikal & horizontal.
- **Input Fields:** Border radius, padding, dan focus state yang konsisten.
- **Social Login:** Alignment tombol login (Google/Facebook) jika ada.

### 5. Help/Info (`/help`, `/terms`, dll)

- **Readability:** Line-height dan max-width text agar nyaman dibaca.
- **Navigation:** Link di sidebar/header yang jelas.
- **Content Padding:** Jarak antar section konten.

---

## ✅ Validasi Checklist

Setelah setiap halaman diperbaiki, pastikan:

- [ ] `npm run build:ui` berhasil (tanpa error).
- [ ] `npm run lint` pass (tidak ada error baru).
- [ ] Tidak ada elemen yang terpotong (overflow hidden).
- [ ] Responsive test: Mobile (<768px), Tablet (768-1024px), Desktop (1025px+), Large (1440px+).
- [ ] Visual tema arcade tetap terjaga (warna, font, rounded).

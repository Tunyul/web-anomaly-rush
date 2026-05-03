# Help Page Layout Documentation

**Last Updated:** 2026-05-03  
**Status:** Skeleton/Wireframe Phase (No Content)  
**File Location:** `public/help.html` + `public/css/features/help-page.css`

---

## Overview

Help page menggunakan **skeleton/wireframe pattern** dengan border dashed transparan sebagai placeholder visual sebelum konten diisi. Pattern ini memudahkan maintenance dan revisi layout tanpa terdistraksi oleh konten.

---

## Section Structure

### 1. Hero Section (`.help-hero`)

**Layout:** Grid 2 kolom (MC Character Zone + Content Zone)

#### Left Column - MC Character Zone (`.help-mc-zone`)

- **Character Placeholder:** `.help-mc-character-placeholder` (280x380px, dashed border)
- **Floating Icons:** 3 icon floating dengan animasi
  - `.floating-icon-1`: top 10%, right 15%
  - `.floating-icon-2`: bottom 25%, left 10%
  - `.floating-icon-3`: top 45%, left 20%

#### Right Column - Content Zone (`.help-content-zone`)

- **Title:** `.skeleton.skeleton-title` (height: 48px, width: 60%)
- **Subtitle:** `.skeleton.skeleton-subtitle` (height: 24px, width: 40%)
- **Search Bar:** `.skeleton-search-bar` (height: 56px, rounded 50px)
- **Quick Links:** Placeholder untuk navigasi cepat (belum diimplementasi)

**Responsive Behavior:**

- Desktop (>768px): Grid 2 kolom side-by-side
- Mobile (≤768px): Stack vertikal, MC zone pindah ke atas (order: -1)

---

### 2. Categories Section (`.help-categories`)

**Layout:** Grid auto-fit dengan minmax(280px, 1fr)

#### Section Header

- **Title:** `.skeleton.skeleton-section-title` (height: 36px, max-width: 400px)
- **Subtitle:** `.skeleton.skeleton-section-subtitle` (height: 18px, max-width: 500px)

#### Category Cards (`.help-category-card.skeleton-card`)

Setiap card memiliki struktur:

- **Icon Placeholder:** `.category-icon-placeholder` (64x64px, circular, dashed border)
- **Title:** `.skeleton.skeleton-category-title` (height: 22px, width: 70%)
- **Description:** `.skeleton.skeleton-category-desc` (height: 14px, width: 90%)
- **Count Badge:** `.skeleton.skeleton-category-count` (height: 24px, min-width: 60px)

**Hover Effect:**

- Border color berubah ke gold (`rgba(255, 215, 0, 0.5)`)
- Transform translateY(-4px)
- Background opacity meningkat

**Total Cards:** 6 cards (placeholder untuk kategori FAQ)

**Responsive Behavior:**

- Desktop: Grid 3 kolom
- Tablet: Grid 2 kolom
- Mobile: Grid 1 kolom

---

### 3. Popular Articles Section (`.help-popular-articles`)

**Layout:** Flex column, max-width 800px centered

#### Section Header

- **Title:** `.skeleton.skeleton-section-title`
- **Subtitle:** `.skeleton.skeleton-section-subtitle`

#### Article List Items (`.popular-article-item.skeleton-article`)

Setiap item memiliki struktur:

- **Icon:** FontAwesome icon (`.article-icon`, fa-circle-question)
- **Content Area:**
  - Title: `.skeleton.skeleton-article-title` (height: 20px)
  - Excerpt: `.skeleton.skeleton-article-excerpt` (height: 14px, width: 80%)
- **Arrow Indicator:** FontAwesome chevron-right (`.article-arrow`)

**Hover Effect:**

- Border color berubah ke gold
- Transform translateX(4px)
- Arrow bergerak ke kanan

**Total Items:** 5 items (placeholder untuk artikel populer)

---

### 4. Contact CTA Section (`.help-contact-cta`)

**Layout:** Grid 2 kolom (1.5fr : 1fr)

#### Left Column - Content (`.contact-cta-content`)

- **Title:** `.skeleton.skeleton-contact-title` (height: 36px, max-width: 80%)
- **Description:** `.skeleton.skeleton-contact-desc` (height: 18px, max-width: 90%)
- **Button:** `.skeleton-btn` (inline-flex, gap: 12px)
  - Icon: fa-headset
  - Text: "Hubungi Support"
  - Style: Dashed border gold, rounded 50px

#### Right Column - Decoration (`.contact-cta-decoration`)

- **Character Placeholder:** `.contact-character-placeholder` (200x280px, dashed border orange)
- Label: "Monster/Mascot"

**Responsive Behavior:**

- Desktop: Grid 2 kolom side-by-side
- Mobile: Stack vertikal, content di atas, decoration di bawah

---

## CSS Pattern Standards

### Skeleton Base Class

```css
.skeleton {
  background: linear-gradient(90deg, #e0e0e0 25%, #f0f0f0 50%, #e0e0e0 75%);
  background-size: 200% 100%;
  animation: skeletonLoading 1.5s ease-in-out infinite;
  border-radius: 8px;
}
```

### Wireframe Container Pattern

```css
.example-placeholder {
  border: 2px dashed rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.03);
  position: relative;
}

.example-placeholder::before {
  content: 'Label';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: rgba(255, 255, 255, 0.4);
  font-family: 'Fredoka', sans-serif;
}
```

### Floating Animation

```css
@keyframes floatHelp {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.floating-icon {
  animation: floatHelp 3s ease-in-out infinite;
}
```

### Parallax Background

```css
.help-page::before {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 200%;
  background: url('/assets/background/bg-help-parallax.png') repeat-y center top;
  background-size: cover;
  z-index: -1;
  animation: parallaxScroll 30s linear infinite;
}
```

---

## Key Design Tokens

### Colors

- Primary Blue: `#00AEEF`
- Accent Orange: `#FF5722`
- Gold/Yellow: `#FFCC00` / `#FFD700`
- Dark Panel: `#1F2937`
- Skeleton Border: `rgba(255, 255, 255, 0.3)`
- Skeleton Background: `rgba(255, 255, 255, 0.03)`

### Typography

- Headings: `Fredoka` (weight 600-700)
- Body: `Nunito` (weight 400-600)
- Title Scale: `clamp(2.5rem, 5vw, 3.5rem)`
- Body Scale: `clamp(0.98rem, 1.05vw, 1.05rem)`

### Spacing

- Section Padding: `60px 0` (top/bottom)
- Container Max-Width: `1200px`
- Grid Gap: `24px` - `40px`
- Card Padding: `24px` - `32px`

### Border Radius

- Cards: `16px` - `20px`
- Buttons: `50px` (capsule)
- Icons: `50%` (circular) or `12px` (rounded square)

---

## Implementation Checklist

### Completed

- ✅ Hero Section dengan MC character placeholder
- ✅ Floating icons dengan animasi
- ✅ Search bar skeleton
- ✅ Categories grid dengan 6 card placeholders
- ✅ Popular articles list dengan 5 item placeholders
- ✅ Contact CTA dengan mascot/monster zone
- ✅ Responsive behavior (mobile/desktop)
- ✅ Skeleton loading animation
- ✅ Hover effects pada interactive elements
- ✅ Parallax background animation

### Pending (Menunggu Instruksi)

- ⏳ Konten actual (text, images, icons)
- ⏳ Quick navigation links
- ⏳ Service status banner
- ⏳ Breadcrumb navigation
- ⏳ Accordion FAQ structure
- ⏳ Live chat widget integration
- ⏳ Search functionality
- ⏳ Dynamic content loading dari API

---

## Continuity Notes

Jika AI agent restart atau ada gangguan:

1. **File Utama:**
   - HTML: `/home/tayo/projects/web-anomaly-rush/public/help.html`
   - CSS: `/home/tayo/projects/web-anomaly-rush/public/css/features/help-page.css`
   - JS: `/home/tayo/projects/web-anomaly-rush/public/js/features/info-page.js`

2. **Pattern Kunci:**
   - Semua placeholder menggunakan class `.skeleton` + modifier spesifik
   - Border dashed `rgba(255, 255, 255, 0.3)` untuk wireframe
   - Min-height pada section untuk memastikan scrollability
   - Grid layout untuk responsive design

3. **Testing Command:**

   ```bash
   npm run dev              # Start dev server
   npm run build:ui         # Build Vue components
   npm run lint             # Check code quality
   npm run test:e2e         # Run E2E tests
   ```

4. **Next Steps:**
   - Tambahkan konten sesuai instruksi user
   - Implementasi search functionality
   - Integrasi dengan backend API untuk dynamic content
   - Tambahkan halaman info page lain (support, terms, privacy, refund)

---

## Benchmark References

Pattern diadaptasi dari:

- Helpshift (Stumble Guys, Monopoly GO)
- Zendesk (Clash of Clans, Hay Day)
- Custom game support pages (20+ games analyzed)

Lihat: `docs/references/universal-game-support-benchmark.md`

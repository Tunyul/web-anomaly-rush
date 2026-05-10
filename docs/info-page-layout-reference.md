# Info Page UI/UX Layout Reference - Help Page Pattern

**Purpose**: Standar layout dan arsitektur UI/UX untuk semua halaman info (Help, Support, Terms, Privacy, Refund).

**Status**: ✅ FINAL - Implementasi sudah verified dan working.

---

## 1. File Structure

```
public/
├── help.html                              ← Halaman utama
├── css/
│   ├── core/
│   │   ├── portal-nav.css                 ← Navbar styles
│   │   └── site-footer.css               ← Footer styles
│   ── features/
│       ├── help-page.css                  ← Page-specific styles
│       ├── support-page.css               ← Other info pages
│       ├── terms-page.css
│       ├── privacy-page.css
│       └── refund-page.css
└── js/
    └── core/
        └── portal-nav.js                  ← Clip-path mechanism (CRITICAL)
```

---

## 2. HTML Structure (Mandatory)

### 2.1 Body Tag Attributes

```html
<body
  class="info-page info-page--help with-portal-nav"
  data-info-page="help"
  data-info-layout-version="2026-04-info-v1"
></body>
```

**Required classes:**

- `.info-page` - Base class untuk semua info pages
- `.info-page--[name]` - Page-specific identifier (help/support/terms/privacy/refund)
- `.with-portal-nav` - Indicate navbar presence

### 2.2 Complete DOM Structure

```html
<body>
  <!-- Overlay (mandatory) -->
  <div class="info-overlay"></div>

  <!-- Fixed Navbar -->
  <nav class="landing-nav portal-nav" aria-label="Primary">
    <div class="container landing-nav-inner">
      <!-- Brand -->
      <!-- Nav Links -->
      <!-- Mobile Menu Button -->
    </div>
  </nav>

  <!-- Scrollable Main Container -->
  <main class="help-main help-page-scrollable">
    <div class="help-content-wrapper">
      <!-- HERO SECTION: Outside container (full-width background) -->
      <section class="help-hero help-overlap-section">
        <div class="container">
          <!-- Hero content with MC character + search -->
        </div>
      </section>

      <!-- CONTENT GRID -->
      <div class="container help-grid-container">
        <!-- Main Content (Left) -->
        <div class="help-main-content">
          <section class="help-categories">...</section>
          <section class="help-popular-articles">...</section>
          <section class="help-topics">...</section>
          <section class="help-faq">...</section>
        </div>

        <!-- Sidebar (Right, Sticky) -->
        <aside class="help-sidebar">
          <div class="sidebar-card">
            <!-- Sidebar content -->
          </div>
        </aside>
      </div>

      <!-- FULL-WIDTH CTA SECTION -->
      <section class="help-contact-cta">
        <div class="container">
          <!-- Contact CTA content -->
        </div>
      </section>
    </div>
  </main>

  <!-- Footer -->
  <footer class="site-footer">...</footer>
</body>
```

### 2.3 Critical Structural Rules

| Rule                                         | Description                                | Impact                     |
| -------------------------------------------- | ------------------------------------------ | -------------------------- |
| Hero section OUTSIDE `.container`            | Full-width background, constrained content | Consistent hero appearance |
| Hero MUST have `.help-overlap-section` class | JS clip-path targeting                     | Navbar overlap clipping    |
| Content grid uses `.help-grid-container`     | 2-column layout (main + sidebar)           | Proper alignment           |
| Sidebar uses `position: sticky`              | Stays visible while scrolling              | UX enhancement             |
| CTA section OUTSIDE grid but INSIDE wrapper  | Full-width background                      | Visual separation          |

---

## 3. CSS Architecture

### 3.1 Scroll Container Setup (CRITICAL)

```css
.help-page-scrollable {
  position: relative;
  z-index: 1;
  height: 100vh;
  overflow-y: auto;
  overscroll-behavior: none;
}

.help-content-wrapper {
  padding-top: 106px; /* Match navbar height */
  min-height: 100%;
  display: flex;
  flex-direction: column;
}
```

**Why this matters:**

- `.help-page-scrollable` is THE scroll container (not viewport)
- `padding-top: 106px` accounts for fixed navbar
- `overflow-y: auto` creates isolated scroll context
- `overscroll-behavior: none` prevents scroll chaining

### 3.2 Navbar Styling

```css
.portal-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100 !important; /* Must be above all content */
  height: 106px;
}
```

### 3.3 Sidebar Sticky Pattern

```css
.help-sidebar {
  position: sticky;
  top: 126px; /* 106px navbar + 20px spacing */
  z-index: 50;
}
```

**Important:** `top: 126px` = navbar height (106px) + buffer space (20px)

### 3.4 Section Styling

```css
.help-hero {
  /* Full-width background */
  background: linear-gradient(...);
  padding: 40px 0;
}

.help-categories {
  /* Card grid layout */
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}
```

---

## 4. Clip-Path Navbar Overlap Mechanism

### 4.1 How It Works

**Problem:** Content scrolls behind fixed navbar and bleeds through.

**Solution:** Dynamic `clip-path: inset()` applied by JS when section overlaps navbar.

### 4.2 JavaScript Implementation

**File:** `public/js/core/portal-nav.js` (Lines 218-275)

```javascript
const checkOverlap = () => {
  // 1. Detect page type
  let wrapperClass;
  if (scrollableContainer.classList.contains('help-page-scrollable')) {
    wrapperClass = '.help-content-wrapper';
  }

  // 2. Select sections (DIFFERENT for Help vs other pages)
  let sections;
  if (wrapperClass === '.help-content-wrapper') {
    // Help page: all sections (nested structure)
    sections = document.querySelectorAll('.help-content-wrapper section');
  } else {
    // Other pages: direct child sections
    sections = document.querySelectorAll(`${wrapperClass} > .container > section`);
  }

  // 3. Check each section position
  sections.forEach((section) => {
    const sectionRect = section.getBoundingClientRect();
    const containerRect = scrollableContainer.getBoundingClientRect();
    const relativeTop = sectionRect.top - containerRect.top;

    // 4. Apply clip-path if overlapping
    if (relativeTop < navbarHeight + bufferSpace && relativeTop + sectionRect.height > 0) {
      nav.classList.add('has-overlap');
      const clipAmount = Math.max(0, navbarHeight + bufferSpace - relativeTop);
      section.style.clipPath = `inset(${clipAmount}px 0 0 0)`;
    } else {
      section.style.clipPath = 'inset(0 0 0 0)';
    }
  });

  // 5. Remove class if no overlap
  const isAnyClipped = Array.from(sections).some(
    (s) => s.style.clipPath && s.style.clipPath !== 'inset(0 0 0 0)',
  );
  if (!isAnyClipped) {
    nav.classList.remove('has-overlap');
  }
};
```

### 4.3 Key Values

| Constant        | Value   | Purpose                        |
| --------------- | ------- | ------------------------------ |
| Navbar height   | `106px` | Fixed navbar height            |
| Buffer space    | `20px`  | Gap between content and navbar |
| Total clip zone | `126px` | 106px + 20px                   |

### 4.4 Why Help Page Needs Different Selector

**Help Page Structure:**

```
.help-content-wrapper
  ├── section.help-hero (direct child)
  └── .container
      └── .help-main-content
          └── section.help-categories (nested, 2 levels deep)
```

**Other Pages (Support/Terms):**

```
.support-content-wrapper
  └── .container
      ├── section.support-hero (direct child)
      ── section.support-categories (direct child)
```

**Result:** Help page uses `.help-content-wrapper section` (all sections), other pages use direct child selector.

---

## 5. Design System Standards

### 5.1 Color Palette

| Purpose           | Color     | Usage                       |
| ----------------- | --------- | --------------------------- |
| Primary CTA       | `#FFCC00` | Buttons, highlights, badges |
| Background/Header | `#00AEEF` | Navbar, hero backgrounds    |
| Accent            | `#FF5722` | Special elements, warnings  |
| Dark Elements     | `#1F2937` | Cards, panels               |
| Text              | `#FFFFFF` | All text                    |
| Gold Border       | `#FFCC00` | Card borders, decorative    |

### 5.2 Typography

```css
/* Headings */
font-family: 'Fredoka', sans-serif;
font-weight: 600-700;

/* Body */
font-family: 'Nunito', sans-serif;
font-weight: 400-600;

/* Sizes */
--heading-xl: clamp(2.5rem, 6vw, 4.2rem);
--heading-lg: clamp(1.8rem, 4vw, 2.5rem);
--heading-md: clamp(1.2rem, 2vw, 1.5rem);
--body: clamp(0.98rem, 1.05vw, 1.05rem);
--body-sm: clamp(0.85rem, 0.9vw, 0.9rem);
```

### 5.3 Component Patterns

**Dark Panel (Cards):**

```css
background: #1f2937;
border: 3px solid #ffcc00;
border-radius: 24px;
padding: 24px;
```

**Hero Shell:**

```css
background: linear-gradient(180deg, #00aeef 0%, #008cba 100%);
border-bottom: 3px solid #ffcc00;
border-radius: 0 0 32px 32px;
```

**Buttons (Capsule):**

```css
border-radius: 999px;
padding: 12px 24px;
font-weight: 600;
```

---

## 6. Layout Dimensions

### 6.1 Container

```css
.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}
```

### 6.2 Grid System

```css
.help-grid-container {
  display: grid;
  grid-template-columns: 1fr 320px; /* Main content + Sidebar */
  gap: 40px;
  align-items: start;
}

@media (max-width: 1024px) {
  .help-grid-container {
    grid-template-columns: 1fr; /* Single column on tablet/mobile */
  }

  .help-sidebar {
    position: relative;
    top: 0;
    order: -1; /* Sidebar moves above content on mobile */
    margin-bottom: 40px;
  }
}
```

### 6.3 Spacing Scale

| Type                | Value         | Usage                                 |
| ------------------- | ------------- | ------------------------------------- |
| Section padding     | `60px 0 80px` | Vertical spacing between sections     |
| Contact CTA padding | `0 0 20px`    | **LOCKED** - Do not change            |
| Card gap            | `24px`        | Grid gap between cards                |
| Element gap         | `12px`        | Small spacing between inline elements |

---

## 7. Implementation Checklist

### For New Info Pages

- [ ] Body has correct class structure (`.info-page.info-page--[name]`)
- [ ] Navbar is fixed with `z-index: 100`
- [ ] Main container uses `[page]-page-scrollable` class
- [ ] Content wrapper uses `[page]-content-wrapper` class
- [ ] Wrapper has `padding-top: 106px`
- [ ] Hero section has `.help-overlap-section` class (or equivalent)
- [ ] Sections are properly nested for JS selector
- [ ] Sidebar uses `position: sticky; top: 126px` (if applicable)
- [ ] Contact CTA section padding locked to `0 0 20px`
- [ ] All cards use Dark Panel styling (border-radius: 24px, 3px solid gold border)
- [ ] Responsive breakpoints tested at 1024px and 768px
- [ ] Navbar overlap clip-path tested on scroll

### Testing Steps

1. Open page at `http://localhost:3000/[page]`
2. Scroll down slowly - content should clip behind navbar (no bleeding)
3. Scroll back up - clip-path should reset to `inset(0 0 0 0)`
4. Resize to 1024px - layout should switch to single column
5. Resize to 768px - sidebar should move above content
6. Check navbar remains visible at all times

---

## 8. Common Pitfalls

### ❌ Wrong: Section Selector Mismatch

```css
/* DON'T use sibling selector */
.portal-nav.has-overlap ~ main .help-hero {
  clip-path: inset(0 0 0 0);
}
```

**Why it fails:** Selector `~` requires sibling elements, but `.help-hero` is inside `main`.

### ❌ Wrong: Applying clip-path to wrong element

```css
/* DON'T apply to scroll container */
.help-page-scrollable {
  clip-path: inset(...);
}
```

**Why it fails:** Clip-path on scroll container cuts entire viewport, not individual sections.

### ❌ Wrong: Incorrect padding-top

```css
/* DON'T use different values */
.help-content-wrapper {
  padding-top: 80px; /* Wrong! */
}
```

**Why it fails:** Must match navbar height (106px) or content overlaps.

### ✅ Correct Pattern

```css
/* Help page */
.help-content-wrapper {
  padding-top: 106px;
}

/* JS handles clip-path dynamically */
section.style.clipPath = `inset(${clipAmount}px 0 0 0)`;
```

---

## 9. Files Reference

| File                                | Purpose                          | Critical?    |
| ----------------------------------- | -------------------------------- | ------------ |
| `public/help.html`                  | Help page markup                 | Yes          |
| `public/css/features/help-page.css` | Help page styles                 | Yes          |
| `public/js/core/portal-nav.js`      | Clip-path mechanism              | **CRITICAL** |
| `public/css/core/portal-nav.css`    | Navbar styles                    | Yes          |
| `public/support.html`               | Support page (similar structure) | Reference    |
| `public/terms.html`                 | Terms page (similar structure)   | Reference    |

---

## 10. Version History

| Version                | Date    | Changes                                               |
| ---------------------- | ------- | ----------------------------------------------------- |
| 2026-04-info-v1        | 2026-04 | Initial implementation                                |
| 2026-05-navbar-fix     | 2026-05 | Fixed navbar overlap clipping mechanism               |
| 2026-05-help-structure | 2026-05 | Added help-overlap-section class, updated JS selector |

---

## 11. Quick Reference for AI Agents

**When working on info pages:**

1. **Check JS selector in `portal-nav.js`** - Help page needs different selector
2. **Hero must have overlap class** - `.help-overlap-section` or equivalent
3. **Padding-top must be 106px** - Match navbar height
4. **Contact CTA padding locked** - `0 0 20px` (do not change)
5. **Sticky sidebar top value** - `126px` (navbar + buffer)
6. **Test clip-path on scroll** - Content should not bleed through navbar
7. **Test responsive** - Single column at 1024px, sidebar reposition at 768px

**Common error:** "Content bleeding through navbar" → Check JS selector matches HTML structure.

---

**Last Updated:** 2026-05-10  
**Status:** ✅ FINAL - Verified working implementation  
**Maintainer:** AI Agents (reference this doc for all info page work)

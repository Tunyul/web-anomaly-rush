# Update Page (Blog) - Skeleton & Wireframe Documentation

**Tanggal:** 2026-05-10  
**File:** `public/update.html` | **CSS:** `public/css/features/blog-page.css`  
**Type:** Skeleton/Wireframe Layout (no real content)

---

## LAYOUT STRUCTURE

### Page Container

```html
<body class="info-page info-page--blog with-portal-nav">
  <main class="blog-main blog-page-scrollable">
    <div class="blog-content-wrapper"></div>
  </main>
</body>
```

### Grid System

- **Hero Layout**: `1fr 1.3fr` (MC zone | Content zone)
- **Content Grid**: `1fr 320px` (Main content | Sidebar)
- **Featured Post**: `1.1fr 1fr` (Image | Content)
- **Contact CTA**: `1.5fr 1fr` (Content | Character)

---

## SECTION BREAKDOWN

### 1. HERO SECTION (`.blog-hero`)

**Position**: Top of page  
**Min-height**: 550px  
**Padding**: 160px 0 80px

**Left Column (MC Zone)**:

- Character placeholder: 320×420px, dashed border, `rgba(255,255,255,0.02)` bg
- 3 floating icons: 52×52px, positioned absolute, animation 3.5s

**Right Column (Content Zone)**:

- Title skeleton: 64px height, 85% width
- Subtitle skeleton: 28px height, 65% width
- Search bar: 52px height, max-width 520px
- Quick links: 4 items, 44px height each

---

### 2. FEATURED POST (`.blog-featured`)

**Margin-bottom**: 70px

**Card Structure**:

- Two-column grid layout
- Left: Image skeleton (min-height 340px)
- Right: Content area with 5 elements:
  - Badge: 26px height, 110px width
  - Title: 36px height, 95% width
  - Date: 20px height, 130px width
  - Excerpt: 68px height, 100% width
  - Button: 44px height, 150px width

**Card Styling**: Transparent bg, 3px dashed border `rgba(255,255,255,0.15)`, 24px border-radius

---

### 3. IMAGE SLIDER (`.blog-image-slider`)

**Margin-bottom**: 70px

**Slider Components**:

- Container: 100% width, 24px border-radius, overflow hidden
- Track: Flexbox, transition 0.5s cubic-bezier
- 3 Slides:
  - Image: 360px height, skeleton animation
  - Content overlay: Gradient bottom-to-top, 40px padding
  - Title: 36px height, 70% width
  - Description: 24px height, 50% width

**Controls**:

- Prev/Next buttons: 48×48px, absolute positioned
- Dots: 12px circles, active state 28px width

---

### 4. FILTER TABS (`.blog-filter-tabs`)

**Margin-bottom**: 50px  
**Layout**: Flex row, gap 14px

**4 Tab Placeholders**:

- Size: 40px height, 130px width
- Border-radius: 20px (capsule)
- First tab marked as active (gold tint)

---

### 5. POSTS GRID (`.blog-posts-grid`)

**Margin-bottom**: 80px

**Grid Layout**:

- Auto-fill, minmax 340px, gap 36px
- 3 post cards per row (desktop)

**Post Card Structure** (same as featured but single column):

- Image skeleton: min-height 340px
- Content padding: 36px 40px
- 5 skeleton elements (badge, title, date, excerpt, button)

**Load More Button**: Center-aligned, 52px height, 190px width

---

### 6. SIDEBAR (`.blog-sidebar`)

**Position**: Sticky, top 126px, z-index 50

**Card 1 - Recent Posts**:

- Min-height: 320px
- Title: 26px height, 55% width
- 4 items: 64px height each, gap 14px

**Card 2 - Categories**:

- Same dimensions
- 5 items: 40px height each

**Card Styling**: `#1f2937` bg, `#ffcc00` border (3px), 24px border-radius, 8px bottom shadow

---

### 7. CONTACT CTA (`.blog-contact-cta`)

**Min-height**: 420px  
**Padding**: 20px 0 60px

**Layout**:

- Left content: Title (44px), Description (28px), 3 icons (64×88px), Button (52px)
- Right character: 220×300px placeholder, orange dashed border

---

## SKELETON SPECIFICATIONS

### Skeleton Animation

```css
@keyframes skeletonLoading {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
```

**Gradient Pattern**:

- Base: `rgba(255,255,255,0.04)` → `rgba(255,255,255,0.08)` → `rgba(255,255,255,0.04)`
- Size: 200% 100%
- Animation: 2s ease-in-out infinite

### Component Colors

- **Title/Heading**: `rgba(255,255,255,0.10)` base, `rgba(255,255,255,0.16)` highlight
- **Body/Text**: `rgba(255,255,255,0.06)` base, `rgba(255,255,255,0.10)` highlight
- **CTA/Accent**: `rgba(255,204,0,0.12)` base, `rgba(255,204,0,0.18)` highlight
- **Border**: `rgba(255,255,255,0.06)` - `rgba(255,255,255,0.15)` dashed

---

## COMPONENT DIMENSIONS REFERENCE

| Element           | Height | Width            | Border-radius |
| ----------------- | ------ | ---------------- | ------------- |
| Hero title        | 64px   | 85%              | 14px          |
| Hero subtitle     | 28px   | 65%              | 10px          |
| Search bar        | 52px   | 100% (max 520px) | 26px          |
| Quick link        | 44px   | 100% (max 320px) | 12px          |
| Badge             | 26px   | 110px            | 13px          |
| Post title        | 36px   | 95%              | 10px          |
| Post date         | 20px   | 130px            | 8px           |
| Post excerpt      | 68px   | 100%             | 10px          |
| Post button       | 44px   | 150px            | 22px          |
| Sidebar item      | 40px   | 100%             | 12px          |
| Sidebar recent    | 64px   | 100%             | 14px          |
| Filter tab        | 40px   | 130px            | 20px          |
| Contact icon      | 64px   | 88px             | 14px          |
| Contact button    | 52px   | auto             | 26px          |
| Slide image       | 360px  | 100%             | 24px          |
| MC character      | 420px  | 320px            | 24px          |
| Contact character | 300px  | 220px            | 24px          |

---

## RESPONSIVE BREAKPOINTS

### 1024px

- Sidebar: Position relative, order -1 (moves above content)
- Contact CTA: Single column, 32px padding

### 768px

- Hero layout: Single column, gap 40px
- MC zone: Order -1 (moves above content)
- MC character: Max-width 280px
- Content zone: Text-align center

---

## NAVBAR INTEGRATION

**Structure**:

```html
<nav class="landing-nav portal-nav">Brand | Home | Update (active) | Top Up | Help | Masuk</nav>
```

**Behavior**:

- Fixed position, z-index 1000
- Height: 106px (initial padding 16px)
- Scroll > 18px: Class `is-scrolled` added, padding reduces to 8px
- Overlap detection: Adds `has-overlap` class, applies dynamic clip-path
- Buffer space: 20px between navbar and content

**Clipping**:

- Active sections get `clip-path: inset(Xpx 0 0 0)`
- X calculated as: `max(0, 126 - relativeTop)`

---

## KEY IMPLEMENTATION NOTES

1. **All elements are skeleton placeholders** - no real content/images
2. **Custom scroll container** (`.blog-page-scrollable`) - not window scroll
3. **Sticky sidebar** at 126px (navbar 106px + 20px buffer)
4. **Parallax background** via `body.info-page--blog` class
5. **Lenis smooth scroll** disabled for this page
6. **Footer** managed by `help-footer-controller.js`

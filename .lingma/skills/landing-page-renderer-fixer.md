---
name: landing-page-renderer-fixer
description: Fixes landing page renderer issues including placeholder replacement, missing render calls, and data binding from window.landingData. Use when landing page shows placeholders like [GAME TITLE PORTAL] or sections are not rendering.
tools: Read, Write, Edit, Grep
---

# Landing Page Renderer Fixer

Specialist untuk memperbaiki masalah rendering di landing page Anomaly Rush.

## Common Issues

### 1. Placeholder Text Muncul

**Symptom**: Landing page menampilkan `[GAME TITLE PORTAL]`, `[PRIMARY CTA]`, dll  
**Root Cause**: Render functions menggunakan hardcoded placeholders instead of `window.landingData`  
**Fix**: Replace all placeholder divs dengan actual data dari `window.landingData` menggunakan helper `localize()`

### 2. Sections Tidak Render

**Symptom**: HTML containers ada tapi kosong (signalSection, updateSection, ctaSection)  
**Root Cause**: Render functions defined tapi TIDAK dipanggil di `window.renderLanding()`  
**Fix**: Add missing render function calls to `window.renderLanding()`

### 3. Data Tidak Bind

**Symptom**: Section render tapi content kosong/undefined  
**Root Cause**: Render function tidak pull data dari `window.landingData` dengan benar  
**Fix**: Ensure render functions access correct data paths dan handle missing data gracefully

## Workflow

### Step 1: Identify Issue

```javascript
// Check current state
console.log(window.landingData); // Should have 9 sections
console.log(document.getElementById('heroSection').innerHTML); // Check if rendered
```

### Step 2: Read Current Renderer

File: `public/js/landing-renderer.js`

Check:

- Which sections are being rendered in `window.renderLanding()`
- Whether render functions use placeholders or real data
- If localize() helper is used correctly

### Step 3: Fix Render Function

**Before** (Placeholder):

```javascript
const renderHeroSection = () => {
  section.innerHTML = `
    <div class="hero-title-placeholder">[GAME TITLE PORTAL]</div>
    <div class="btn-chunky placeholder-primary">[PRIMARY CTA]</div>
  `;
};
```

**After** (Real Data):

```javascript
const renderHeroSection = () => {
  const hero = window.landingData?.hero;
  if (!hero) return;

  section.innerHTML = `
    <div class="hero-badge">${localize(hero.badge)}</div>
    <h1 class="hero-title">${localize(hero.title)}</h1>
    <p class="hero-body">${localize(hero.body)}</p>
    <div class="hero-actions">
      ${hero.actions
        .map(
          (action) => `
        <a href="${action.href}" class="btn-chunky btn-${action.tone}">
          <i class="${action.icon}"></i>
          ${localize(action.label)}
        </a>
      `,
        )
        .join('')}
    </div>
  `;
};
```

### Step 4: Add Missing Render Calls

**Before**:

```javascript
window.renderLanding = () => {
  renderHeroSection();
  renderPortalLanes();
  renderLiveCatalog();
  renderFooter();
  observeRevealItems();
};
```

**After**:

```javascript
window.renderLanding = () => {
  renderHeroSection();
  renderPortalLanes();
  renderLiveCatalog();
  renderOfficialFlow(); // ADDED
  renderUpdateHub(); // ADDED
  renderCtaSection(); // ADDED
  renderFooter();
  observeRevealItems();
};
```

### Step 5: Verify Data Structure

Ensure `public/js/landing-data.js` has complete data:

```javascript
window.landingData = {
  hero: {
    /* complete with title, body, actions, etc */
  },
  portalLanes: {
    /* 3 lane cards */
  },
  liveCatalog: {
    /* 4 gem packs + 3 bundles */
  },
  officialFlow: {
    /* 4 steps + status tracking */
  },
  updateHub: {
    /* FAQ, trust cues, release info */
  },
  cta: {
    /* final call-to-action */
  },
  footer: {
    /* complete footer */
  },
};
```

## Key Helper Functions

### localize()

```javascript
const localize = (text) => {
  if (!text) return '';
  if (typeof text === 'string') return text;
  const lang = document.documentElement.lang || 'id';
  return text[lang] || text.id || text.en || '';
};
```

### renderParallaxLayer()

```javascript
const renderParallaxLayer = (layer) => {
  return `
    <div class="parallax-layer" 
         style="background-image: url('${layer.image}'); 
                transform: translateZ(${layer.depth}px);">
    </div>
  `;
};
```

## Testing Checklist

After fixing renderer:

1. ✅ Open `http://localhost:3000/` in browser
2. ✅ Check all 6 sections render correctly:
   - heroSection
   - lanesSection
   - packsSection
   - signalSection
   - updateSection
   - ctaSection
3. ✅ No placeholder text visible (`[...]` patterns)
4. ✅ Bilingual switch works (ID ↔ EN)
5. ✅ Smooth scroll navigation works
6. ✅ Scroll reveal animations trigger
7. ✅ No console errors

## Files to Modify

- `public/js/landing-renderer.js` - Main render logic
- `public/js/landing-data.js` - Data source (if needed)
- `public/css/landing.css` - Styles for new elements (if needed)

## Common Mistakes to Avoid

❌ **Don't** hardcode text in renderer  
✅ **Do** pull from `window.landingData` via `localize()`

❌ **Don't** forget to add render function calls  
✅ **Do** verify all sections are called in `window.renderLanding()`

❌ **Don't** modify HTML structure in `public/index.html`  
✅ **Do** let renderer generate HTML dynamically

❌ **Don't** remove existing working sections  
✅ **Do** only fix broken/incomplete sections

## Example: Complete Hero Section Fix

```javascript
const renderHeroSection = () => {
  const section = document.getElementById('heroSection');
  const hero = window.landingData?.hero;

  if (!section || !hero) {
    return;
  }

  section.innerHTML = `
    <div class="container">
      <section class="hero-shell reveal" data-landing-section="hero">
        <!-- Layer 1: Static Gradient Base -->
        <div class="hero-bg-gradient"></div>
            
        <!-- Layer 2: Animated Gradient Overlay -->
        <div class="hero-bg-animated"></div>
            
        <!-- Layer 3: Optional Parallax Tiles -->
        <div class="hero-parallax-container" aria-hidden="true">
          ${HERO_PARALLAX_LAYERS.map(renderParallaxLayer).join('')}
        </div>
            
        <div class="hero-layout">
          <div class="hero-character-wrapper">
            <img src="/assets/ui/izan-hero.png" 
                 alt="Izan - Main Character" 
                 class="hero-character-img">
          </div>
          <div class="hero-content-right">
            <div class="hero-badge">${localize(hero.badge)}</div>
            <h1 class="hero-title">${localize(hero.title)}</h1>
            <p class="hero-body">${localize(hero.body)}</p>
            
            <div class="hero-actions">
              ${hero.actions
                .map(
                  (action) => `
                <a href="${action.href}" 
                   class="btn-chunky btn-${action.tone}">
                  <i class="${action.icon}"></i>
                  ${localize(action.label)}
                </a>
              `,
                )
                .join('')}
            </div>
            
            <div class="store-badges-container">
              <a href="#" class="store-badge-link">
                <img src="/assets/icons/google-play-badge.svg" 
                     alt="Get it on Google Play" 
                     class="store-badge-img">
              </a>
              <a href="#" class="store-badge-link">
                <img src="/assets/icons/app-store-badge.svg" 
                     alt="Download on the App Store" 
                     class="store-badge-img">
              </a>
            </div>
            
            ${
              hero.chips
                ? `
              <div class="hero-chips">
                ${hero.chips
                  .map(
                    (chip) => `
                  <span class="chip">${localize(chip)}</span>
                `,
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
        </div>
      </section>
    </div>
  `;
};
```

## Validation Command

```bash
# Start dev server
npm run dev

# Open browser and check:
# http://localhost:3000/

# Verify no console errors
# Verify all sections visible
# Test language switch
```

---

**Goal**: Landing page renders completely with real data from `window.landingData`, no placeholders, all 6 sections visible, bilingual support working.

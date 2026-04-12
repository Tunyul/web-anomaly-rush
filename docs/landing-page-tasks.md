# Landing Page Home - Task Breakdown

## 🎯 Goal

Finalize landing page homepage dengan **3 section ringkas** (Hero, Game World, Official Store) yang siap produksi.

---

## 📋 Section 1: HERO

### Tasks

- [x] Struktur HTML Hero section
- [x] Layered background system (gradient + animated overlay)
- [x] Placeholder judul `[GAME TITLE PORTAL]`
- [x] Placeholder tombol `[PRIMARY CTA]` & `[SECONDARY CTA]`
- [x] Store badges (Google Play + App Store) - **DONE**
- [ ] **Assets needed:** Hero title text/logo game
- [ ] **Assets needed:** Character illustration (Izan running pose)

### M365 Copilot Image Specs

| Asset                 | Prompt Style                                               | Size            | Format               |
| --------------------- | ---------------------------------------------------------- | --------------- | -------------------- |
| Hero Character (Izan) | Anime style, boy running, colorful background, game mascot | 1:1 (1024x1024) | PNG (transparent bg) |
| Game Logo/Title       | Stylized text "ANOMALY RUSH", arcade font, glowing effect  | 16:9            | PNG                  |

---

## 📋 Section 2: GAME WORLD

### Tasks

- [x] Section container dengan jelly panel style
- [x] 3 kartu lane (Runner, Koin, Trofi)
- [x] Placeholder text di dalam kartu
- [ ] **Assets needed:** Icon Izan (small, for lane card)
- [ ] **Assets needed:** Icon Coin 2x (gold coin with x2 badge)
- [ ] **Assets needed:** Icon Trophy (golden trophy)

### M365 Copilot Image Specs

| Asset               | Prompt Style                                             | Size          | Format               |
| ------------------- | -------------------------------------------------------- | ------------- | -------------------- |
| Izan Character Icon | Anime boy, full body, cheerful pose, simple background   | 1:1 (512x512) | PNG (transparent bg) |
| Gold Coin 2x        | 3D gold coin, shiny, "2x" text overlay, game asset style | 1:1 (512x512) | PNG (transparent bg) |
| Golden Trophy       | Arcade trophy, glowing, victory cup, cartoon style       | 1:1 (512x512) | PNG (transparent bg) |

---

## 📋 Section 3: OFFICIAL STORE

### Tasks

- [x] Section container dengan dark panel style
- [x] 3 paket produk (Small, Standard, Big)
- [x] Pricing display (Rp 15.000, 45.000, 99.000)
- [x] Tombol "BUY GEMS" per paket
- [x] Trust Badges sidebar (Verified UID, Instant Grant, Secure Webhook)
- [ ] **Assets needed:** Diamond icon (blue gem, game style)
- [ ] **Assets needed:** Trust badge icons (shield, lightning, magnet)

### M365 Copilot Image Specs

| Asset                    | Prompt Style                                           | Size          | Format               |
| ------------------------ | ------------------------------------------------------ | ------------- | -------------------- |
| Blue Diamond/Gem         | faceted blue gem, glowing, game currency, 3D render    | 1:1 (512x512) | PNG (transparent bg) |
| Shield Icon (Verified)   | Blue shield, checkmark, security badge, flat design    | 1:1 (256x256) | PNG (transparent bg) |
| Lightning Icon (Instant) | Yellow lightning bolt, speed, instant action, simple   | 1:1 (256x256) | PNG (transparent bg) |
| Magnet Icon (Secure)     | Red horseshoe magnet, attraction, secure pull, cartoon | 1:1 (256x256) | PNG (transparent bg) |

---

## 🎨 UI/UX Styling Tasks

### Global

- [x] Arcade color palette (#00AEEF, #FFCC00, #FF5722, #1F2937)
- [x] Chunky button style (3D shadow, rounded)
- [x] Panel borders (4px thick, solid color)
- [x] Typography (Fredoka headings, Nunito body)
- [ ] **Task:** Add hover animations untuk semua tombol
- [ ] **Task:** Add scroll reveal animations untuk section

### Responsive

- [ ] **Task:** Test mobile layout (375px)
- [ ] **Task:** Test tablet layout (768px)
- [ ] **Task:** Test desktop layout (1920px)

---

## 🧪 Testing Tasks

### Visual

- [ ] Screenshot comparison (before/after asset integration)
- [ ] Color contrast check (WCAG AA)
- [ ] Cross-browser test (Chrome, Firefox, Safari)

### Functional

- [ ] Button hover states
- [ ] Store badge links (placeholder #)
- [ ] Smooth scroll behavior
- [ ] Parallax background animation

### Performance

- [ ] Image optimization (WebP conversion)
- [ ] Lazy loading untuk assets di bawah fold
- [ ] Lighthouse score target: 90+

---

## 📦 Asset Checklist

### Existing (Already in repo)

- [x] `public/assets/icons/google-play-badge.svg`
- [x] `public/assets/icons/app-store-badge.svg`
- [x] `public/assets/mc/run/` (Izan sprite sheets)
- [x] `public/assets/ui/diamond.png` (fallback)

### To Generate via M365 Copilot

- [ ] Izan character (1024x1024)
- [ ] Game logo/title (1920x1080)
- [ ] Coin 2x icon (512x512)
- [ ] Trophy icon (512x512)
- [ ] Diamond gem icon (512x512)
- [ ] Shield badge (256x256)
- [ ] Lightning badge (256x256)
- [ ] Magnet badge (256x256)

### To Design/Source

- [ ] Hero background pattern (subtle game elements)
- [ ] Footer social icons (Discord, Twitter, Instagram, YouTube)

---

## 🚀 Deployment Checklist

- [ ] All placeholders replaced with real assets
- [ ] Build passes: `npm run build:ui`
- [ ] Lint passes: `npm run lint`
- [ ] E2E smoke test passes
- [ ] Lighthouse score > 90
- [ ] No console errors
- [ ] Mobile responsive verified
- [ ] Commit & push to develop branch

---

## 💡 M365 Copilot Usage Tips

### Prompt Template

```
Generate an anime-style game asset:
- Subject: [DESCRIBE OBJECT]
- Style: Colorful anime, arcade game aesthetic, clean lines
- Background: Transparent or solid color (specify)
- Mood: Playful, energetic, child-friendly
- Output: 1:1 aspect ratio, high resolution
```

### Best Practices

1. Generate multiple variations per asset
2. Request transparent background (PNG)
3. Specify "game asset" or "UI icon" in prompt
4. Use consistent color palette across all assets
5. Export as PNG with transparency

---

## 📅 Timeline (Estimate)

| Phase              | Tasks                                  | Duration     |
| ------------------ | -------------------------------------- | ------------ |
| Asset Generation   | All M365 Copilot images                | 1-2 days     |
| Asset Integration  | Replace placeholders, adjust CSS       | 1 day        |
| Polish & Animation | Hover effects, scroll reveals          | 1 day        |
| Testing & QA       | Cross-browser, responsive, performance | 1 day        |
| **Total**          |                                        | **4-5 days** |

---

## 📝 Notes

- Keep anime style consistent (check `docs/external-mobile-reference-docs.md` for reference)
- All assets must be optimized before commit (use `scripts/generate-assets.js`)
- Test on real devices, not just browser devtools
- Maintain "Brainrot/Colorful" aesthetic - NO generic fintech/SaaS vibes
- Archive this file after completion

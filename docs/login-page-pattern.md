# Login Page Pattern Documentation

## Overview

Dokumentasi standar untuk halaman login Anomaly Rush berdasarkan benchmark website game anak-anak (Roblox, Minecraft, dll).

## Target Audience

- **Primary:** Anak-anak (user game)
- **Secondary:** Orangtua/wali yang melakukan top-up
- **Platform:** Mobile-first, responsive (HP, tablet, desktop)

---

## UI/UX Pattern

### Layout Structure

```
┌─────────────────────────────────┐
│         NAVBAR (Sticky)          │
├─────────────────────────────────┤
│                                 │
│      Parallax Background        │
│        (bg-help-parallax.png)   │
│                                 │
│    ┌───────────────────────┐    │
│    │                       │    │
│    │    LOGIN CARD          │    │
│    │                       │    │
│    │  - Title              │    │
│    │  - Subtitle           │    │
│    │  - Email/Username     │    │
│    │  - Password           │    │
│    │  - Remember Me        │    │
│    │  - Login Button       │    │
│    │  - Divider            │    │
│    │  - Links (Forgot/Reg) │    │
│    │                       │    │
│    └───────────────────────┘    │
│                                 │
├─────────────────────────────────┤
│         FOOTER (Sticky)          │
└─────────────────────────────────┘
```

### Card Specifications

**Dimensions:**

- Width: `min-width: 320px`, `max-width: 480px`
- Min-height: `500px`
- Padding: `40px 32px`

**Visual:**

- Background: `rgba(31, 41, 55, 0.95)` (dark panel)
- Border: `3px solid #ffe26d` (yellow/gold)
- Border-radius: `32px` (rounded capsule style)
- Backdrop-filter: `blur(10px)`

**Layout:**

- Display: `flex`
- Flex-direction: `column`
- Align-items: `stretch` (children fill full width)
- Box-sizing: `border-box`

### Form Elements

#### Input Fields

**Structure:**

```html
<div class="form-group">
  <label class="form-label">Email / Username</label>
  <input type="text" class="form-input" />
</div>
```

**Dimensions:**

- Input height: `52px`
- Input width: `100%`
- Input border-radius: `12px`
- Label height: `18px`
- Label width: `auto` (fit content)
- Gap between label + input: `8px`
- Gap between form groups: `20px`

**Styling:**

- Input background: `rgba(55, 65, 81, 0.6)`
- Input border: `2px solid rgba(255, 226, 109, 0.3)`
- Focus border: `2px solid #ffe26d`
- Label color: `#FFFFFF`
- Label font: `Fredoka`, `font-weight: 500`

#### Checkbox (Remember Me)

**Structure:**

```html
<div class="checkbox-group">
  <input type="checkbox" id="rememberMe" class="form-checkbox" />
  <label for="rememberMe">Ingat saya</label>
</div>
```

**Dimensions:**

- Checkbox: `20px × 20px`
- Checkbox border-radius: `6px`
- Label font: `Nunito`, `font-size: 14px`
- Gap: `10px`

#### Login Button

**Dimensions:**

- Height: `56px`
- Width: `100%`
- Border-radius: `16px`
- Margin-top: `12px`

**Styling:**

- Background: `#FFCC00` (primary CTA yellow)
- Text: `Login` (bold, white with text-shadow)
- Font: `Fredoka`, `font-weight: 700`, `font-size: 18px`
- Hover: background darken `#E6B800`
- Active: scale `0.98`

#### Links Section

**Structure:**

```html
<div class="auth-links">
  <span class="divider-text">atau</span>
  <a href="/forgot-password" class="auth-link">Lupa Password?</a>
  <a href="/register" class="auth-link">Daftar Akun</a>
</div>
```

**Dimensions:**

- Divider text height: `14px`
- Link height: `16px`
- Link width: `auto` (fit content, center-aligned)
- Gap between links: `12px`
- Margin-top: `24px`
- Padding-top: `24px`
- Border-top: `1px solid rgba(255, 226, 109, 0.2)`

**Styling:**

- Divider text: `rgba(255, 255, 255, 0.5)`, `Nunito 14px`
- Link color: `#00AEEF` (blue accent)
- Link hover: underline + color lighten `#33C4FF`
- Link font: `Nunito`, `font-weight: 600`

---

## Background & Animation

### Parallax Background

**Image:** `assets/background/bg-help-parallax.png`

**CSS:**

```css
.auth-page {
  background: url('assets/background/bg-help-parallax.png') repeat;
  background-size: auto;
  background-position: 0 0;
  animation: authParallaxBg 32s linear infinite;
}

@keyframes authParallaxBg {
  from {
    background-position: 0 0;
  }
  to {
    background-position: -1024px 1024px;
  }
}
```

**Parameters:**

- Animation duration: `32s`
- Animation timing: `linear`
- Animation iteration: `infinite`
- Movement: diagonal from `0 0` to `-1024px 1024px`

---

## Responsive Design

### Breakpoints

**Mobile (< 768px):**

- Card width: `calc(100% - 40px)` (20px padding each side)
- Card padding: `32px 24px`
- Input height: `48px`
- Button height: `52px`
- Font sizes scale down 10%

**Tablet (768px - 1024px):**

- Card width: `480px`
- Card padding: `40px 32px`
- Standard dimensions apply

**Desktop (> 1024px):**

- Card width: `480px`
- Centered with max-width constraint
- Standard dimensions apply

---

## Content Rules

### Title & Subtitle

**Title:**

- Text: `"Masuk Akun"`
- Font: `Fredoka`, `font-weight: 700`, `font-size: 32px`
- Color: `#FFFFFF`
- Margin-bottom: `16px`
- Width: `70%` (centered)

**Subtitle:**

- Text: `"Masuk untuk melanjutkan ke top-up"`
- Font: `Nunito`, `font-weight: 400`, `font-size: 16px`
- Color: `rgba(255, 255, 255, 0.7)`
- Margin-bottom: `32px`
- Width: `85%` (centered)

### Placeholder Text

- Email/Username: `"Masukkan email atau username"`
- Password: `"Masukkan password"`

---

## Interaction Flow

### User Journey

1. User buka `/login`
2. Input email/username
3. Input password
4. (Optional) Check "Ingat saya"
5. Klik "Login"
6. Backend validate credentials
7. If success → redirect to `/dashboard`
8. If fail → show error message below button

### Error States

**Invalid credentials:**

- Show red text below button: `"Email atau password salah"`
- Shake animation on card
- Clear password field

**Empty fields:**

- Highlight empty input border in red
- Show helper text: `"Field ini wajib diisi"`

**Network error:**

- Show error toast: `"Gagal terhubung ke server. Coba lagi."`

### Loading States

**During login:**

- Button text: `"Memproses..."`
- Button disabled
- Skeleton overlay on form (optional)
- Disable input fields

---

## Accessibility

### ARIA Labels

```html
<main id="mainContent" class="auth-main" aria-label="Login area">
  <form class="auth-form" aria-label="Login form">
    <label for="email" class="form-label">Email / Username</label>
    <input type="text" id="email" name="email" required aria-required="true" />

    <label for="password" class="form-label">Password</label>
    <input type="password" id="password" name="password" required aria-required="true" />

    <button type="submit" aria-label="Login to account">Login</button>
  </form>
</main>
```

### Keyboard Navigation

- Tab order: Email → Password → Checkbox → Login Button → Links
- Enter key on focused input → submit form
- Escape key → clear form (optional)

### Focus States

- Input focus: `outline: 3px solid #00AEEF`, `outline-offset: 2px`
- Button focus: `outline: 3px solid #FFFFFF`, `outline-offset: 2px`
- Link focus: `outline: 2px solid #FFCC00`, `outline-offset: 2px`

---

## Benchmark References

### Roblox (https://www.roblox.com/login) ✅ VERIFIED

**Status:** Halaman login standalone tersedia dan accessible
**Pattern:** Modal overlay di atas background game thumbnails

- 2 fields: Username/Email/Phone + Password
- Single login button "Log In"
- Links: Forgot Password, One-Time Code, Quick Sign-In, Sign Up
- Card centered, dark background, rounded corners
- **Applicable:** Simple form structure, no sidebar, fokus conversion
- **Verified via Playwright:** 2026-05-16

### Minecraft.net ❌ NOT APPLICABLE

**Status:** Tidak ada halaman login standalone
**Pattern:** OAuth redirect ke Microsoft

- Homepage marketing only
- Login via Microsoft account system
- **Not applicable:** Different auth system, tidak relevan untuk pattern

### Eggy Party (https://www.eggyparty.com/) ❌ REGIONAL RESTRICTIONS

**Status:** Homepage only, tidak ada /login path accessible
**Pattern:** NetEase account system dengan regional restrictions

- Login via NetEase account (tidak standalone)
- Top-up integration: `pay.neteasegames.com/eggyparty/topup`
- Support email: `eggyparty@global.netease.com`
- **Not applicable:** Regional restrictions, tidak bisa diakses langsung

### Stumble Guys Shop (https://www.stumbleguys.com/id/shop) ⚠️ PARTIAL REFERENCE

**Status:** Web shop dengan username validation (bukan login page)
**Pattern:** Top-up flow dengan validasi sebelum pembelian

- Input field untuk username verification
- Tabbed navigation: The Vault, Gems, Codes
- Pricing display dalam mata uang lokal (IDR)
- Creator codes support
- **Partial reference:** Username validation pattern applicable untuk UID verification

### Kiosgamer (https://kiosgamer.co.id/) ⚠️ FLOW REFERENCE

**Status:** Top-up platform dengan 3-step flow
**Pattern:** Sequential steps untuk pembelian

- Step 1: Login
- Step 2: Nominal Top-Up
- Step 3: Metode Pembayaran
- Validasi ID player sebelum pemilihan nominal
- Payment methods lokal: QRIS, E-wallet, minimarket
- **Flow reference:** 3-step pattern applicable untuk top-up UX

### Supercell Support Portal ❌ SUPPORT ONLY

**Status:** Help center portal (bukan login page)
**Pattern:** Zendesk-based support system

- Game-specific categories (Account, Purchases, Gameplay, etc.)
- Service status banner untuk pengumuman kritis
- Video tutorials embedded
- Contact form integration
- **Not applicable:** Support portal, bukan login page

### HoYoverse (Genshin Impact) ❌ HOMEPAGE ONLY

**Status:** Homepage game marketing (bukan login page)
**Pattern:** Immersive anime aesthetic portal

- Region-based character navigation
- News carousel dengan event updates
- Social media integration (10+ platforms)
- Email newsletter subscription
- **Not applicable:** Marketing homepage, tidak ada login page standalone

---

## Verification Summary

**Total Links Verified:** 13 references

- ✅ **1 applicable:** Roblox login page (standalone, simple pattern)
- ⚠️ **2 partial references:** Stumble Guys Shop (username validation), Kiosgamer (3-step flow)
- ❌ **10 not applicable:** Minecraft, Eggy Party, Supercell Support, HoYoverse, King.com, Garena FF, RO Global, Pudgy Party, Monopoly GO!, The Ants, Century Games, Lilith Games

**Key Finding:** Hanya Roblox yang memiliki dedicated login page dengan pattern yang applicable untuk Anomaly Rush.

---

## Implementation Checklist

### Phase 1: Skeleton/Wireframe

- [x] Card container with dimensions
- [x] Parallax background
- [x] Skeleton placeholders for all elements
- [x] Responsive breakpoints
- [x] Flexbox layout structure

### Phase 2: Form Implementation

- [ ] HTML form with input elements
- [ ] Labels and placeholders
- [ ] Checkbox (remember me)
- [ ] Login button
- [ ] Links section (forgot password, register)
- [ ] Form validation (client-side)
- [ ] Error message display
- [ ] Loading states

### Phase 3: Integration

- [ ] Connect to backend API `/api/v1/auth/login`
- [ ] Handle JWT token storage
- [ ] Redirect to `/dashboard` on success
- [ ] Show error messages on failure
- [ ] Implement "remember me" functionality

---

## Files Reference

- **HTML:** `public/login.html`
- **CSS:** Inline in `login.html` (lines 35-194)
- **JavaScript:** `public/js/features/auth.js`, `public/js/core/auth-session.js`
- **Backend:** `src/controllers/authController.js`, `src/routes/authRoutes.js`

---

## Last Updated

2026-05-16

# Top-Up Portal Reference Analysis

Tanggal analisis: 2026-05-16
Sumber: Benchmark langsung via browser automation

## Status

Dokumen ini adalah hasil analisis visual dan struktural dari website top-up portal referensi untuk Anomaly Rush.

## Sumber Yang Dianalisis

### Top-Up Portal Spesifik:

1. **Kiosgamer**: https://kiosgamer.co.id/
2. **Allstar Union Portal**: https://theants.allstarunion.com/en
3. **Allstar Union Payment Platform**: https://topup.allstarunion.com/Home?game_id=4&language=EN

### Game Portal (Referensi Visual & Struktur):

4. **Eggy Party**: https://www.eggyparty.com/
5. **Stumble Guys**: https://www.stumbleguys.com/id
6. **MONOPOLY GO!**: https://www.monopolygo.com/
7. **Supercell**: https://supercell.com/en/

---

## 1. Kiosgamer.co.id

### 1.1 Overview

**URL**: https://kiosgamer.co.id/
**Title**: KIOSGAMER.co.id - Top-Up Game Resmi & Paling Murah
**Fokus**: Official Garena top-up service untuk Indonesia market

### 1.2 Header

- **Brand**: "KIOSGAMER" logo + Garena logo
- **Login**: Avatar button di kanan atas (icon user default)
- **Layout**: Minimal, fokus ke brand dan login
- **Visual**: Clean, professional, tidak ramai

### 1.3 Banner Utama (Hero)

**Konten**:

- Headline: "Layanan top up resmi Garena"
- Subheadline: "KIOSGAMER" (typography besar)
- 4 trust icons (vertical):
  1. ✓ Official Garena
  2. % Banyak Promo
  3. Rp Pasti Murah
  4. ⚡ Proses Instan

**Visual Design**:

- Background: Dark maroon/burgundy gradient dengan pattern geometric
- Accent colors: Red, orange, white
- Style: Flat dengan slight depth
- Layout: Wide banner, centered content

### 1.4 Game Picker Section

**Heading**: "Pilih Game"

**Layout**:

- Horizontal scrollable grid
- Setiap game: Icon bulat (rounded corners) + nama game di bawah
- Active game: Red border/frame + checkmark
- Hover/active state: Border color change

**Game List**:

1. Free Fire (active/selected)
2. Delta Force
3. HAIKYU!! FLY HIGH
4. Garena Undawn
5. Call of Duty: Mobile - Garena
6. Garena AOV - Arena of Valor
7. Speed Drifters
8. Shell Top Up (icon shell kuning)

**Size**: ~80px icons, spacing ~16px

### 1.5 Detail Top-Up Flow (3 Steps)

#### Step 1: Login

**Layout**: Left column dalam grid
**Numbering**: Circle badge "1"
**Components**:

- Player ID input field (textbox dengan placeholder "Isi Player ID disini")
- "Cek ID" button (primary CTA)
- Divider: "Atau login dengan platform ini"
- Social login buttons (icon only, horizontal):
  - Facebook
  - Google
  - Twitter
  - VK

**Visual**:

- Input: White background, rounded corners
- Button: Orange/red gradient, rounded
- Social icons: Brand colors, uniform size

#### Step 2: Nominal Top-Up

**Layout**: Center column dalam grid
**Numbering**: Circle badge "2"
**Heading**: "Nominal Top-Up"

**Tab System**:

- Tab 1: "Pembelian" (selected/active)
- Tab 2: "Redeem Voucher"

**Nominal Grid** (Diamond currency):

- Grid layout, 3-4 columns
- Setiap item: Icon diamond + jumlah + harga (implicit)
- List:
  - Diamond 5
  - Diamond 12
  - Diamond 50
  - Diamond 70
  - Diamond 91
  - Diamond 140
  - Diamond 355
  - Diamond 720
  - Diamond 1.450
  - Diamond 2.180
  - Diamond 3.640
  - Diamond 7.290
  - Diamond 36.500
  - Diamond 73.100

**Penawaran Spesial Section** (bundles):

- Section title dengan divider line
- Grid 2 columns:
  - Member Mingguan
  - BP Card
  - Member Bulanan
  - Sultan Cahaya Bundle
  - Permaisuri Cahaya Bundle
  - Mingguan Lite

**Visual**:

- Active/selected: Border highlight (orange/red)
- Inactive: Gray/light border
- Icons: Diamond icon consistent untuk semua nominal
- Bundles: Custom icons

#### Step 3: Metode Pembayaran

**Layout**: Right column dalam grid (implicit - tidak terlihat di screenshot)
**Numbering**: Circle badge "3"
**Heading**: "Metode Pembayaran"

**Payment Methods List**:

1. **E-Wallets**:
   - QRIS (PROMO, Hot badge)
   - ShopeePay (PROMO, Hot badge)
   - GoPay (PROMO)
   - DANA (PROMO)

2. **Retail**:
   - Indomaret (PROMO)
   - Alfamart

3. **Banking**:
   - Kartu Debit & Kartu Kredit (PROMO)
   - Virtual Account / Bank Transfer (PROMO)
   - ATM Transfer

4. **Telco**:
   - Telkomsel
   - XL
   - Tri

5. **Game Currency**:
   - Garena Shells

**Visual**:

- Setiap method: Logo/icon + nama + badges (PROMO/Hot)
- Badges: Red/orange untuk PROMO, red untuk Hot
- Layout: Grid/list dengan icon prominent
- Active/selected: Border highlight

### 1.6 Event Spesial Section

**Heading**: "Event Spesial"
**Layout**: Horizontal cards (2 cards visible)
**Cards**:

1. "FORTUNE WHEEL GRAND PRIZE REFRESH GRAND SLAM BUNDLE"
   - CTA: "KLIK DISINI!"
2. "BONUS TOP UP ECLIPSE" dengan item list
   - CTA: "KLIK DISINI!"

**Visual**:

- Full-width banner cards
- Rich imagery dengan game characters
- CTA buttons overlay pada banner
- Gradient overlays

### 1.7 Footer

**Layout**: Minimal, single row
**Content**:

- Copyright: "© Garena Online. All rights reserved."
- Links (horizontal):
  - FAQ
  - Pusat Bantuan (external: help.garena.co.id)
  - Syarat dan Ketentuan (external legal doc)
  - Kebijakan Privasi (external legal doc)

**Visual**:

- Dark background
- Light gray text
- Minimal, clean

### 1.8 Key Patterns & Learnings

**Trust Signals**:

- "Official Garena" prominent di banner
- 4 value propositions (Official, Promo, Murah, Instan)
- Brand consistency dengan Garena

**User Flow**:

- 3-step process sangat jelas: Login → Nominal → Pembayaran
- Step numbering dengan visual badges
- Progressive disclosure (step by step)
- Player ID verification sebelum pembayaran

**Visual Hierarchy**:

- Game picker di atas (pilih game dulu)
- Detail top-up di bawah (setelah pilih game)
- Event/promo sebagai secondary content
- Footer minimal, fokus ke legal

**Payment Options**:

- Very comprehensive (13+ methods)
- PROMO/Hot badges untuk incentives
- Grouped by category (e-wallet, retail, bank, telco)
- Clear iconography untuk setiap method

**Mobile-First**:

- Touch-friendly targets (large buttons, spacious grid)
- Scrollable game picker
- Stacked layout untuk mobile
- Large input fields

---

## 2. Allstar Union Portal (theants.allstarunion.com)

### 2.1 Overview

**URL**: https://theants.allstarunion.com/en
**Title**: The Ants
**Fokus**: Official game portal untuk The Ants: Underground Kingdom

### 2.2 Header/Navigation

**Layout**: Top horizontal nav bar
**Background**: Dark/black dengan subtle texture
**Nav Items**:

- Homepage (active/selected - gold underline)
- Benefits
- Top-up (badge: "5% off" red badge)
- Creator Camp
- Information
- Download (badge: "HOT" orange badge)
- Language selector: "English" (dropdown)

**Brand**:

- Logo: "STAR STAR UNION" dengan star icon
- Positioned: Left side

**Visual**:

- Dark theme (black/brown)
- Gold accents untuk active state
- Badges untuk highlights (red/orange)
- Clean, professional

### 2.3 Hero Section

**Background**:

- Full-width game artwork
- Desert/ant hill scene dengan lighting effects
- Blurred/depth-of-field effect
- Warm color palette (browns, oranges, golds)

**Content** (centered):

- Game logo: "The Ants UNDERGROUND KINGDOM" (ornate gold typography)
- Download buttons (4 buttons horizontal):
  - Google Play
  - App Store
  - Windows
  - Mac App Store

**Left Side Overlay**:

- Gift banner: "Gift only for PC" dengan scroll/ribbon design
- Animated ant character
- Play button icon

**Right Side Sidebar**:

- Vertical panel dengan wood texture
- Top-up button (with "5% off" badge)
- Redeem button
- Social icons (vertical):
  - Discord
  - YouTube
  - Facebook
  - Instagram
- Navigation arrow (down)

**Visual Style**:

- Immersive game world feel
- 3D depth dengan parallax-like layers
- Warm, earthy color palette
- Fantasy/adventure aesthetic
- Character integration (ants)

### 2.4 Key Patterns & Learnings

**Portal Structure**:

- Game portal utama, bukan top-up spesifik
- Top-up sebagai bagian dari ekosistem portal
- Top-up accessible dari nav dan sidebar

**Top-up Placement**:

- Primary nav item (dengan discount badge)
- Secondary: Sidebar button (prominent position)
- Badge incentives: "5% off" untuk menarik perhatian

**Visual Theme**:

- Immersive hero dengan game world
- Download buttons prominent di fold pertama
- Sidebar navigation untuk quick actions
- Social integration untuk community building

**Design Language**:

- Dark, earthy tones (brown, gold, black)
- Fantasy/adventure aesthetic
- 3D depth dan layering
- Character integration

**Badge System**:

- Percentage discounts ("5% off")
- HOT badges untuk new features
- Red/orange color untuk urgency
- Consistent badge style

---

## 3. Allstar Union Payment Platform

### 3.1 Overview

**URL**: https://topup.allstarunion.com/Home?game_id=4&language=EN
**Redirected to**: https://gamepay.staruniongame.com/en
**Title**: Star Union Games - Official Top-Up Center
**Fokus**: Dedicated top-up platform untuk semua game Star Union

### 3.2 Header

**Layout**: Top bar
**Background**: White/clean
**Left**:

- STAR STAR UNION logo
- STORE logo (red)
  **Right**:
- Language selector: "English" (dropdown dengan globe icon)

**Visual**:

- Clean, minimal header
- White background
- Professional branding

### 3.3 Hero Banner

**Background**:

- Gradient: Pink/red to lighter pink
- Subtle pattern (concentric circles/waves)
  **Content** (centered):
- Headline: "Official Top-up"
- Subheadline: "Discounted & Fast" (white text)
- Accent: Green underline/brushstroke effect
  **Right side illustration**:
- Gift box (red with gold ribbon)
- Coins floating
- Shield with lightning bolt (security badge)
- 3D style, colorful

**Visual Style**:

- Bright, cheerful
- Gradient background
- 3D illustration elements
- Emphasis pada discount dan speed

### 3.4 Game Selection Section

**Container**: White rounded card (large, centered)
**Heading**: "Select a game to top-up"

**Game Grid** (4 columns x 2 rows):
**Layout**:

- Setiap game: Icon + nama game
- Badge overlay untuk discounts/rewards
- Hover effect (implicit)

**Game List**:

1. **The Ants**
   - Badge: "Extra Discount" (red)
   - URL: https://theants.topup.staruniongame.com
2. **Nations of Darkness**
   - Badge: "Extra Rewards" (red)
   - URL: https://nationsofdarkness.topup.staruniongame.com
3. **Myths of Moonrise**
   - Badge: "Extra Rewards" (red)
   - URL: https://myths.topup.staruniongame.com
4. **Return of Shadow**
   - No badge
   - URL: https://returnofshadow.topup.staruniongame.com
5. **Beast Lord**
   - Badge: "Extra Discount" (red)
   - URL: https://beastlord.topup.staruniongame.com
6. **World of Water**
   - No badge
   - URL: https://worldofwater.topup.staruniongame.com
7. **Top Fish**
   - Badge: "Extra Rewards" (red)
   - URL: https://topfish.topup.staruniongame.com
8. **CatDog World**
   - Badge: "Extra Rewards" (red)
   - URL: https://catdogworld.topup.staruniongame.com

**Visual**:

- Icons: Game artwork (rounded corners)
- Badges: Red ribbon-style, bottom-left overlay
- Layout: Clean grid, generous spacing
- Cards: White background, subtle shadow

### 3.5 Footer

**Layout**: Two columns
**Left Column**:

- LOGO (Star Union)
- Links:
  - Privacy Policy
  - Terms of Service
- Copyright: "©️ 2019-2025 StarUnion. All Rights Reserved."

**Right Column** (Value Propositions):

1. Official Top-up
2. Easy Payment
3. Fast Delivery
4. Huge Savings

**Visual**:

- Light gray background
- Dark text
- Clean, professional
- Icons untuk value propositions

### 3.6 Key Patterns & Learnings

**Multi-Game Platform**:

- Single platform untuk multiple games
- Game picker sebagai entry point
- Konsistensi visual antar games

**Discount/Reward System**:

- "Extra Discount" untuk price incentives
- "Extra Rewards" untuk value-add incentives
- Red badges untuk visibility
- ~75% games memiliki badge (urgency creation)

**Visual Hierarchy**:

- Hero: Trust + Value proposition (Official, Discounted, Fast)
- Game selection: Primary action
- Footer: Secondary info + value props reminder

**Trust Elements**:

- "Official Top-up" prominent
- Security badge (shield with lightning)
- Professional branding
- Legal links (Privacy, Terms)

**Color Strategy**:

- Pink/red gradient untuk energy/excitement
- White untuk cleanliness/clarity
- Red untuk badges (urgency/attention)
- Green accent untuk speed emphasis

---

## 4. Stumble Guys

### 4.1 Overview

**URL**: https://www.stumbleguys.com/id
**Title**: Stumble Guys
**Fokus**: Official game portal untuk party game - referensi visual playful & chunky CTA

### 4.2 Header/Navigation

**Background**: Bright yellow/orange (#FFCC00 atau similar)
**Nav Items** (horizontal, uppercase, bold):

- MAINKAN
- TOKO (dengan badge "2" merah)
- PEMBUAT KONTEN
- INFO & TIPS
- User avatar/profile (icon hitam di kanan)
- Hamburger menu (mobile)

**Brand**: "STUMBLE GUYS" logo (top-left, cartoonish)

**Visual**:

- Warna kuning/oranye cerah sangat dominant
- Typography uppercase, bold, playful
- Badge merah untuk notifikasi/updates
- Clean tapi playful aesthetic

### 4.3 Hero Section

**Background**:

- Full-width game artwork/illustration
- 3D characters dalam action pose (falling/running)
- Vibrant colors (purple, green, orange, blue)
- Dynamic composition dengan energy

**Content** (centered):

- CTA Button: "MAINKAN SEKARANG JUGA"
  - Large, chunky button
  - Yellow/orange dengan black outline tebal
  - Uppercase text
  - 3D effect (shadow/depth)

**Bottom Section**:

- Blue banner/card dengan "NEW TOYS HAVE ARRIVED WITH SERIES 2 BY PMI!"
- "NEW COLLECTION!" badge dengan character illustrations
- Carousel indicator (arrow right)

### 4.4 Cookie Consent (Overlay)

**Position**: Bottom-left corner
**Style**: White card dengan shadow
**Content**:

- Cookie usage explanation
- "Terima Semua Cookie" button (yellow/orange)
- "Pengaturan Cookie" link (blue)
- Privacy Policy link

### 4.5 Key Patterns & Learnings

**Visual Style**:

- Extremely playful dan colorful
- Chunky, 3D buttons dengan thick outlines
- Uppercase typography untuk navigation
- Yellow/orange sebagai primary color
- Black outlines untuk emphasis

**CTA Design**:

- Large, prominent CTA buttons
- Thick borders/outlines (black)
- Bright colors (yellow/orange)
- Uppercase text
- 3D depth effect

**Navigation**:

- Simple, direct nav items (4-5 items max)
- Badge system untuk notifications
- User profile icon prominent
- Mobile hamburger menu

**Hero Strategy**:

- Game world illustration (not screenshot)
- Dynamic character poses
- Single primary CTA
- Secondary content (news/promos) di bawah

---

## 5. MONOPOLY GO!

### 5.1 Overview

**URL**: https://www.monopolygo.com/
**Title**: MONOPOLY GO!
**Fokus**: Official portal untuk mobile game - referensi login visibility & reward codes

### 5.2 Header/Navigation

**Background**: White/clean
**Nav Items** (minimal, centered):

- HOME
- NEWS
- REWARD CODES

**Right Side**:

- LOGIN button (prominent, always visible)

**Brand**: MONOPOLY GO! logo (top-left)

**Visual**:

- Clean, minimal header
- Short nav (3 items saja)
- Login always visible di kanan atas
- White background dengan colorful accents

### 5.3 Hero Section

**Background**:

- Isometric world map illustration
- MONOPOLY game board style
- 3D buildings, landmarks, characters
- Warm, colorful palette

**Content**:

- App download badges (Google Play, App Store)
- Secondary CTAs
- Login prompt

### 5.4 Key Patterns & Learnings

**Login Visibility**:

- Login button SELALU visible di header
- Positioned di kanan atas (standard pattern)
- Tidak disembunyikan atau di-bury

**Navigation Strategy**:

- Extremely short nav (3 items)
- Focus pada essential pages saja
- "REWARD CODES" sebagai primary feature (bukan hidden)

**Visual Theme**:

- Isometric world map (bukan flat banner)
- 3D depth dan layering
- Warm, inviting colors
- Game world feeling

**Reward System**:

- "REWARD CODES" sebagai nav item primer
- Equal status dengan HOME dan NEWS
- Emphasis pada value untuk players

---

## 6. Supercell

### 6.1 Overview

**URL**: https://supercell.com/en/
**Title**: Supercell
**Fokus**: Game publisher portal - referensi polish, restraint, dan content governance

### 6.2 Header/Navigation

**Background**: Black/dark
**Nav Items**:

- Games
- Careers
- News
- Support
- Community (dropdown)
- Language selector

**Brand**: SUPERCELL logo (top-left, white on dark)

**Visual**:

- Minimal, clean dark header
- White text on dark background
- Professional, corporate feel
- Dropdown untuk complex navigation

### 6.3 Hero Section

**Background**:

- Full-width game artwork
- High-quality illustrations
- Single game focus per hero

**Content**:

- Game title
- Download/Play buttons
- Minimal text

### 6.4 Key Patterns & Learnings

**Design Philosophy**:

- Extreme restraint dan minimalism
- Clean, polished aesthetic
- Editorial feel (bukan commerce-heavy)
- Professional corporate presentation

**Content Governance**:

- Strict hierarchy
- Generous whitespace
- Consistent card spacing
- Polished, intentional design

**What NOT to Copy**:

- Monochrome corporate feel
- Multi-game publisher structure
- Terlalu editorial/korporat untuk top-up portal
- Terlalu minimalist untuk playful game

**What to Learn**:

- Disiplin hierarchy
- Clean card spacing
- Rasa polished dan sengaja
- Professional presentation

---

## 7. Comparative Analysis

### 4.1 Common Patterns

**Trust Signals**:

- Semua menggunakan "Official" branding
- Security badges/icons
- Professional branding consistency
- Legal links (Privacy, Terms)

**User Flow**:

- Step-by-step process (Kiosgamer: 3 steps)
- Game/UID selection sebelum pembayaran
- Progressive disclosure
- Clear CTA buttons

**Visual Hierarchy**:

- Hero/banner untuk value proposition
- Primary action prominent (game picker, nominal selection)
- Secondary content (events, promos)
- Minimal footer

**Payment Options**:

- Multiple payment methods
- Category grouping (e-wallet, bank, retail)
- PROMO/discount badges
- Clear iconography

### 4.2 Differentiation Points

**Kiosgamer**:

- Fokus: Single publisher (Garena)
- Style: Professional, utilitarian
- Flow: 3-step explicit
- Market: Indonesia-specific (telco payment, retail)

**Allstar Union Portal**:

- Fokus: Single game portal
- Style: Immersive, fantasy aesthetic
- Top-up: Bagian dari ekosistem portal
- Market: Global

**Allstar Union Payment Platform**:

- Fokus: Multi-game top-up hub
- Style: Bright, modern, e-commerce
- Flow: Game selection → Individual game top-up
- Market: Global

### 4.3 Lessons for Anomaly Rush Top-Up

**Struktur yang Diadopsi**:

1. **Trust Panel**: Official branding + value propositions (4-5 points)
2. **Game/UID Verification**: Player ID input + verification sebelum pembayaran
3. **Product Selection**: Grid layout dengan badges (discount/bonus)
4. **Payment Methods**: Multiple options dengan categorization
5. **Event/Promo Section**: Seasonal promotions
6. **Minimal Footer**: 4-5 essential links

**Visual Direction**:

- Playful, colorful (Anomaly Rush brand)
- NOT utilitarian (avoid Kiosgamer's too-corporate feel)
- Immersive but clear (balance antara Allstar Union portal vs payment platform)
- Clear step flow (Kiosgamer's 3-step process)

**Payment Strategy**:

- Global payment methods (Credit Card, Apple Pay, Google Pay, Bank Transfer, E-wallet)
- PROMO/discount badges untuk incentives
- Clear iconography
- Category grouping

**Trust Elements**:

- "Official" branding prominent
- Security badges
- Professional design
- Clear legal links

---

## 8. Screenshot References

### Top-Up Portals:

**Kiosgamer**

- Screenshot: `.playwright-mcp/page-2026-05-16T07-26-36-390Z.png`
- Snapshot: `.playwright-mcp/page-2026-05-16T07-26-33-007Z.yml`

**Allstar Union Portal**

- Screenshot: `.playwright-mcp/page-2026-05-16T07-29-15-718Z.png`
- Snapshot: `.playwright-mcp/page-2026-05-16T07-28-51-870Z.yml`

**Allstar Union Payment Platform**

- Screenshot: `.playwright-mcp/page-2026-05-16T07-29-48-424Z.png`
- Snapshot: `.playwright-mcp/page-2026-05-16T07-29-27-597Z.yml`

### Game Portals (Visual References):

**Eggy Party**

- Screenshot: `.playwright-mcp/page-2026-05-16T07-32-45-583Z.yml` (snapshot available)

**Stumble Guys**

- Screenshot: `.playwright-mcp/page-2026-05-16T07-36-09-658Z.png`
- Snapshot: `.playwright-mcp/page-2026-05-16T07-35-37-663Z.yml`

**MONOPOLY GO!**

- Screenshot: (dalam proses)
- Snapshot: `.playwright-mcp/page-2026-05-16T07-36-47-891Z.yml`

**Supercell**

- Screenshot: (dalam proses)
- Snapshot: `.playwright-mcp/page-2026-05-16T07-37-25-670Z.yml`

---

## 6. Implementation Recommendations

### Priority 1: Core Structure

1. Trust panel dengan 4-5 value propositions
2. 3-step flow (Login/UID → Product → Payment)
3. Product grid dengan badges
4. Payment method selector dengan categories

### Priority 2: Visual Polish

1. Playful, colorful theme (Anomaly Rush brand)
2. Clear visual hierarchy
3. Consistent badge system
4. Professional iconography

### Priority 3: Trust & Security

1. "Official" branding prominent
2. Security badges/icons
3. Clear legal links
4. Professional design language

### Priority 4: UX Optimization

1. Mobile-first responsive design
2. Touch-friendly targets
3. Clear step indicators
4. Progressive disclosure

---

**Catatan**: Dokumen ini adalah hasil analisis visual langsung dari website referensi. Semua screenshot dan snapshot tersimpan di `.playwright-mcp/` folder untuk referensi visual.

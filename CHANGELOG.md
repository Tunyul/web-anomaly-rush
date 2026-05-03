# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.7.0-beta.3] - 2026-05-03

This release focuses on Help page UI fixes including navbar active state correction, scroll bounce elimination, wheel scroll functionality restoration, footer visibility and positioning fix, and complete skeleton/wireframe layout redesign with decorative elements. Support page skeleton implementation also added.

### Added

- **Support Page Skeleton Layout**: Complete HTML structure for support page matching help page pattern with 4 sections (Hero, Support Categories, Recent Tickets, Submit Ticket CTA).
- **Support Categories Grid**: 6 skeleton cards (Payment Issues, Grant Problems, Account Access, Order History, Duplicate Charge, Technical Issues) with icon placeholders.
- **Recent Tickets List**: 5 skeleton items replacing popular articles with ticket-specific icons and navigation arrows.
- **Submit Ticket CTA**: 2-column layout with content left and mascot/monster illustration zone right.
- **Support Page CSS**: Created `public/css/features/support-page.css` with class name refactoring (help-* → support-*).
- **Screenshot Automation**: Created `scripts/audit/support-screenshots.js` for desktop and mobile screenshot capture.
- **Help Page Skeleton Layout Redesign**: Complete HTML structure update for 4 sections (Hero, Categories, Popular Articles, Contact CTA) with wireframe placeholders.
- **MC Character Zone**: Left column hero section with character placeholder (280x380px) and floating icons animation.
- **Category Grid Cards**: 6 skeleton cards with icon placeholders, title/description/count badges, hover effects.
- **Popular Articles List**: 5 skeleton items with FontAwesome icons, title/excerpt, arrow indicators, hover animations.
- **Contact CTA Section**: 2-column layout with content left and mascot/monster illustration zone right.
- **Floating Icons Animation**: 3 animated floating icons with different positions and delays in hero section.
- **Skeleton CSS Patterns**: Comprehensive skeleton styles for all elements (titles, descriptions, buttons, cards, articles).
- **Layout Documentation**: Created `docs/help-page-layout-docs.md` for continuity and AI agent recovery.

### Changed

- **Support Page CSS Refactoring**: Batch class name replacement using sed commands (1000+ lines) to maintain consistency with help page pattern.
- **Hero Section Structure**: Redesigned from simple grid to MC character zone + content zone with search bar and quick links placeholders.
- **Categories Grid**: Updated from basic grid to card-based layout with icon placeholders and count badges.
- **Articles List**: Enhanced from simple list to detailed items with icons, excerpts, and arrow navigation indicators.
- **Contact CTA**: Transformed from single column to 2-column layout with decorative character zone.
- **CSS Architecture**: Added extensive skeleton pattern classes (.skeleton-card, .skeleton-article, .skeleton-btn, etc.).

### Fixed

- **Help Page Wheel Scroll Functionality**: Disabled Lenis smooth scroll library for help and support pages by adding `hasCustomScrollContainer()` detection in `app-motion.js`. Native wheel scroll now works properly on `.help-page-scrollable` container.
- **Footer Visibility Bug**: Added `footer-active` class injection in `site-footer.js` after HTML rendering. Footer was hidden due to `opacity: 0` and `visibility: hidden` default styles.
- **Footer Position Fix**: Changed footer from `position: fixed` to `position: relative` in help page CSS. Footer now appears at the bottom of page content instead of floating at viewport bottom.
- **Footer Styling Override**: Added transparent background, dashed top border, and responsive layout (mobile column → desktop row) for footer in help page.
- **Help Navbar Active State**: Moved `active` class from "Home" to "Help" button in `help.html` navigation bar.
- **Help Page Scroll Container**: Restored `height: 100vh` and `overflow-y: auto` for `.help-page-scrollable` after footer position fix removed it accidentally.

## [1.7.0-beta.3] - 2026-05-02

This release focuses on Help page skeleton wireframe implementation with transparent backgrounds, infinite parallax scrolling, and empty section layout structure.

### Added

- **Help Page Skeleton Layout**: Created 4 empty sections (Hero, Categories, Popular Articles, Contact CTA) with wireframe structure.
- **Infinite Parallax Background**: Implemented continuous 30-second loop animation for help page background using `repeat-y` and CSS keyframes.
- **Transparent Skeleton Borders**: Added dashed border placeholders with `rgba(255, 255, 255, 0.3)` for all sections.
- **Section Labels**: Added text labels for each section ("Categories Grid", "Popular Articles List", "Contact CTA Box") with `rgba(255, 255, 255, 0.5)` opacity.

### Changed

- **CSS File**: Switched help.html from `info-page.css` to `help-page.css` for proper styling.
- **Background Transparency**: Removed all solid background colors from sections (`#ffffff`, `#f8f9fa`) to make them fully transparent.
- **Section Min-Height**: Added minimum heights to ensure scrollability (Hero: 500px, Categories: 500px, Articles: 400px, Contact: 400px).
- **Contact CTA Box**: Removed gradient background and box-shadow, replaced with transparent dashed border.

### Fixed

- **Scroll Functionality**: Enabled page scrolling by adding `min-height` to all sections (previously empty sections prevented scroll).
- **Background Visibility**: Ensured parallax background is visible through transparent section containers.

## [1.7.0-beta.2] - 2026-05-02

This release focuses on Help page improvements including CSS error fixes, parallax background integration, scroll functionality enhancements, QA audit fixes for /topup and /help pages, product catalog integration, API endpoint corrections, navbar consistency updates, visual enhancements with animated backgrounds, and Help page cleanup.

### Fixed

- **CSS Color Error**: Fixed invalid hex color `#00aef` to `#00AEEF` throughout `help-page.css` (8 occurrences).
- **404 Product Error**: Resolved "Paket top-up gagal dimuat" error caused by incorrect API URL mapping.
- **Response Parsing**: Corrected frontend logic to extract `result.data` from API response wrapper.
- **Sidebar Data**: Fixed missing launch scope data causing console errors on /help and other info pages.
- **Placeholder Text**: Replaced hardcoded placeholder support details with dynamic values from `.env`.
- **Animation Reset**: Fixed the visual jump in Help page background animation by synchronizing image dimensions (1024px) with the keyframe travel distance (-1024px).

### Added

- **Help Page Parallax Background**: Integrated `bg-help-parallax.png` as fixed parallax background using CSS pseudo-element `::before` for proper layer separation.
- **Scroll Functionality**: Added `.help-page-scrollable` class to enable proper scrolling behavior on Help page.
- **Product Catalog Endpoint**: Added `GET /api/v1/topup/products` to expose the static product catalog to the frontend.
- **Launch Scope Mock**: Implemented mock endpoint `GET /api/v1/public/launch-scope` to support info page sidebar data.
- **Support Config**: Added `SUPPORT_EMAIL` and `SUPPORT_HOURS` to environment configuration.

### Changed

- **Background Implementation**: Moved background from `body` to `::before` pseudo-element with `z-index: -1` to prevent content overlay issues.
- **Help Page Structure**: Updated `help.html` main container to include `.help-page-scrollable` class for better scroll control.
- **Top-up Product Loading**: Fixed frontend API call in `topup.js` to use correct backend route `/api/v1/topup/products`.
- **Catalog Policy**: Populated `catalogPolicy.js` with 7 official products from `TOPUP_PRODUCT_LIST.md` and fixed variable reference typo.
- **Info Page Styling**: Updated `style.css` to apply animated background specifically to `body.info-page--help`.
- **Navbar Consistency**: Synchronized navigation bar structure and CSS classes across `help.html` and `index.html` for unified UI behavior.
- **Help Page Content**: Removed all legacy content from `help.html` body as part of the Info Page Shell refactoring.
- **Background Asset Sync**: Resized `bg-help-parallax.png` from 1254x1254px to 1024x1024px to match the CSS animation travel distance and prevent visual reset/jump every ~32 seconds.

## [1.7.0-beta.1] - 2026-05-01

This release enhances the landing page navigation with scroll-based active state detection, improved section transition animations, and cleaner URL handling.

### Added

- **Scroll-Based Active State**: Navbar links now automatically highlight based on the visible section in the viewport.
- **Section Navigation**: 'Update' link smoothly scrolls to Section 2 without changing browser URL.

### Changed

- **Navbar Logic**: Refined `portal-nav.js` to handle snap-container scroll events for accurate active state tracking.
- **Home Link Behavior**: 'Home' link active on Sections 1, 3, and 4; inactive when Section 2 is in view.
- **Footer Animation**: Optimized footer transition timing from 0.4s to 0.15s for smoother appearance/disappearance.
- **Scroll Duration**: Reduced custom scroll animation duration from 600ms to 400ms for faster section transitions.
- **Footer Hide Logic**: Simplified footer hide behavior to trigger on section change detection instead of wheel event interception.
- **URL Handling**: Replaced hash-based navigation (#section-2) with data attribute approach to keep URL clean at root path (/).

### Fixed

- **Variable Scoping**: Resolved `ReferenceError` in `portal-nav.js` by optimizing scroll container logic.
- **Multiple Active Buttons**: Fixed issue where both Home and Update buttons were active simultaneously on Section 2.
- **Scroll Bounce**: Eliminated bounce-back effect when scrolling from Section 4 to Section 3 by removing wheel event interception.
- **Button vs Scroll Consistency**: Unified animation behavior between navigation buttons and manual scroll/wheel interactions.
- **URL Hash Pollution**: Prevented browser from appending #section-2 to URL when clicking Update navbar link.

## [1.7.0-beta.1] - 2026-04-30

This release marks a significant milestone with the completion of the core landing page sections, enhanced visual identity, and improved repository structure.

### Added

- **Section 4 (Community)**: Fully implemented community section with Izan characters and social media integration.
- **Floating Icons**: Dynamic animated icons for MC Announcer in Section 2.
- **Image Carousel**: Auto-rotating featured news slider in Section 2.
- **Responsive Testing**: Multi-viewport Playwright and Lighthouse CI infrastructure.

### Changed

- **Visual Identity**: Standardized arcade-style UI with consistent MC assets across all sections.
- **Footer Layout**: Improved two-row composition with localized Indonesian content.
- **News Layout**: Refined Section 2 with compact horizontal cards and glassmorphism effects.
- **Repository Hygiene**: Cleaned up temporary scripts and optimized `.gitignore`.

### Fixed

- **Page Visibility**: Resolved `i18n-pending` state issues.
- **MCP Stability**: Increased timeouts for reliable tool integration.
- **Asset Consistency**: Renamed and standardized filenames for better maintainability.

## [1.6.0-beta.6] - 2026-04-30

This release focuses on the Section 4 (Community) implementation, footer layout improvements, and repository maintenance.

<details>
<summary>Task commit - <code>10b8848</code> - <code>chore: restore CHANGELOG.md with complete project history</code></summary>

- Restored `CHANGELOG.md` from previous commit to preserve full project history.
- Removed temporary screenshot files from the repository.

</details>

<details>
<summary>Task commit - <code>b781103</code> - <code>refactor: improve footer layout composition and structure</code></summary>

- Changed footer to a two-row layout: brand/logo left, nav links right (top row); copyright left, version right (bottom row).
- Updated responsive breakpoints for better mobile presentation.
- Reduced padding and gaps for a more compact design.

</details>

<details>
<summary>Task commit - <code>44b56d2</code> - <code>feat: add new MC assets for Section 4 (Community)</code></summary>

- Added `izan-community-hero.png` (left side) with smartphone prop.
- Added `izan-community-announcer.png` (right side) with group chat prop.
- Included generation prompts for consistency with other MC assets.

</details>

<details>
<summary>Task commit - <code>f921b7a</code> - <code>refactor(section-4): improve community section layout and social cards</code></summary>

- Increased MC character size and adjusted grid columns.
- Resized social cards and centered them within the grid.
- Enlarged social buttons and adjusted navigation button positioning.

</details>

<details>
<summary>Task commit - <code>acbbe93</code> - <code>refactor: update section 4 MC assets to match hero and news sections</code></summary>

- Standardized asset references in `index.html` for visual consistency across sections.

</details>

<details>
<summary>Task commit - <code>5f54d47</code> - <code>chore: remove unused screenshots and finalize section 4 styling</code></summary>

- Cleaned up development screenshots and finalized CSS for the site footer.
- Refined snap navigation logic for footer interaction.

</details>

<details>
<summary>Task commit - <code>ab804fe</code> - <code>refactor: simplify and localize section 4 community content</code></summary>

- Translated headings and descriptions to Indonesian.
- Applied glassmorphism effect to social cards and updated button styles to outline with hover fill.
- Removed text shadows to maintain flat design consistency.

</details>

### Added

- **Section 4 Assets**: Izan Community Hero and Announcer characters.
- **Community Layout**: Social media cards with glassmorphism effects.

### Changed

- **Footer Structure**: Implemented a balanced two-row layout with localized content.
- **Visual Consistency**: Standardized MC assets and flat design principles across all sections.

## [1.6.0-beta.6] - 2026-04-29

This release introduces floating icons for the MC announcer, refines the Section 2 news layout, and improves the Section 3 commerce grid.

<details>
<summary>Task commit - <code>795224b</code> - <code>feat: improve Section 3 commerce layout and rename Section 2 icon assets</code></summary>

- Simplified Section 3 to a 3-card product grid (Starter/Standard/Premium).
- Added smooth hover animations with cubic-bezier easing.
- Renamed Section 2 floating icons to clean naming convention (`news-announcement.png`, `news-alert.png`, `news-floating.png`).

</details>

<details>
<summary>Task commit - <code>b8e64e9</code> - <code>feat: add floating icons to Section 2 MC announcer</code></summary>

- Added bell, speech bubble, and newspaper icons around the MC announcer character.
- Implemented unique floating animations for each icon.

</details>

<details>
<summary>Task commit - <code>5658f1a</code> - <code>feat: add floating icons for MC announcer in Section 2</code></summary>

- Created `assets/icons/web/` directory for AI-generated web icons.
- Positioned icons absolutely within the `mc-announcer-zone` container.

</details>

<details>
<summary>Task commit - <code>6334c22</code> - <code>feat: revise section 2 news layout - compact cards and adjusted sizing</code></summary>

- Converted news cards to horizontal layout (thumbnail + content side-by-side).
- Added a 4th news card for a 2x2 grid.
- Increased MC announcer character size and reduced banner carousel max-width.
- Removed shadows from active tabs for flat design compliance.

</details>

### Added

- **Floating Icons**: Notification bell, speech bubble, and newspaper icons for the MC announcer.

### Changed

- **Section 2 Layout**: Compact horizontal news cards and refined spacing.
- **Section 3 Grid**: Streamlined product selection with enhanced hover effects.
- **Asset Naming**: Standardized filenames for Section 2 UI elements.

## [1.6.0-beta.6] - 2026-04-27

This release redesigns Section 2 with an MC announcer, a full-width image carousel, and a refined 3-column news grid.

<details>
<summary>Task commit - <code>9514a2d</code> - <code>feat: redesign section 2 news layout with MC announcer and carousel</code></summary>

- Added Izan MC announcer character on the left side with floating animation.
- Replaced promotional text banner with a full-width image carousel (3 slides, auto-rotate every 4s).
- Changed news grid from 2 columns to 3 columns in a single row.
- Converted news cards to a vertical layout (image top, text bottom).
- Increased MC announcer size and added vertical centering for the section.

</details>

<details>
<summary>Task commit - <code>4f0c866</code> - <code>style(portal): finalize section 2 grid layout and scaling</code></summary>

- Finalized Section 2 grid layout and scaling parameters.
- Ensured consistent visual presentation across different viewport sizes.

</details>

<details>
<summary>Task commit - <code>7ca55cb</code> - <code>chore: ignore local systemd service file</code></summary>

- Updated `.gitignore` to exclude local systemd service files.

</details>

<details>
<summary>Task commit - <code>ccb94a5</code> - <code>style(portal): revamp section 2 layout and news carousel</code></summary>

- Revamped Section 2 layout structure and implemented the news carousel logic.
- Improved visual hierarchy and spacing for the new design elements.

</details>

### Added

- **MC Announcer**: Izan character integrated into the news section.
- **Image Carousel**: Full-width auto-rotating slider for featured news.

### Changed

- **News Grid**: Shifted to a 3-column single-row layout.
- **Card Layout**: Vertical orientation for better image prominence.

## [1.6.0-beta.6] - 2026-04-26

This release focuses on updating the Section 2 layout, implementing wireframe borders, and refining spacing.

<details>
<summary>Task commit - <code>5c20e72</code> - <code>feat: update section 2 layout, wireframe, and spacing</code></summary>

- Added wireframe borders to Section 2 layout elements.
- Removed all padding/margin from news-headline and title-box.
- Simplified section-2-layout padding to use portal-nav-offset with 1rem top spacing.
- Restored content inside wireframe containers (izan character, news carousel).
- Added `news-carousel.js` script.

</details>

### Changed

- **Wireframe Mode**: Applied dashed borders to Section 2 for structural visualization.
- **Spacing**: Optimized padding and margins for cleaner alignment.

## [1.6.0-beta.6] - 2026-04-25

This release replaces Section 2 news content with wireframe placeholders and adjusts the MC Announcement character layout.

<details>
<summary>Task commit - <code>99bef65</code> - <code>feat(section-2): replace news content with wireframe placeholders</code></summary>

- Converted Section 2 content area to wireframe design.
- Replaced h2 title with `[Judul Berita]` placeholder box.
- Added 3 wireframe line placeholders for content area.

</details>

<details>
<summary>Task commit - <code>d58530b</code> - <code>fix(section-2): adjust MC Announcement character layout and sizing</code></summary>

- Changed grid layout from fixed 450px to flexible 1fr 1fr.
- Updated max-width from 100% to 130% for character scaling.
- Replaced fixed max-height with responsive `clamp(850px, 130vh, 1700px)`.
- Added wireframe border styling (2px dashed gold, 16px radius).

</details>

### Changed

- **Wireframe Placeholders**: Implemented structural placeholders for future content.
- **Character Sizing**: Enhanced responsiveness and scaling for the MC Announcer.

## [1.6.0-beta.6] - 2026-04-24

This release introduces the Izan News Announcer asset, cleans up unused files, and resolves Playwright MCP timeouts.

<details>
<summary>Task commit - <code>c9665cc</code> - <code>feat(ui): update section 2 announcer asset</code></summary>

- Replaced previous placeholder with the new Izan News Announcer visual.
- Renamed asset to `izan-news-announcer.png` for consistency.

</details>

<details>
<summary>Task commit - <code>b36b890</code> - <code>chore: cleanup unused assets and update snap-layout styles</code></summary>

- Removed AI-generated placeholder with spaces in filename.
- Updated `snap-layout.css` styling.

</details>

<details>
<summary>Task commit - <code>55aa21a</code> - <code>feat(assets): add Izan news announcer character for Section 2</code></summary>

- Added `izan-news-announcer.png` featuring Izan with a megaphone and anomaly monster.
- Maintained visual consistency with Section 1 arcade style.

</details>

<details>
<summary>Task commit - <code>0004dea</code> - <code>fix: resolve Playwright MCP timeout and improve Section 2 news layout</code></summary>

- Pinned Playwright MCP to stable version 0.0.62 to prevent timeout issues.
- Added working directory and browser path to Playwright MCP configuration.
- Optimized Section 2 news card layout and responsiveness.

</details>

### Added

- **Izan Announcer**: New character asset for the news section.

### Fixed

- **MCP Timeout**: Resolved Playwright integration stability issues.
- **Asset Cleanup**: Removed unused or improperly named files.

## [1.6.0-beta.6] - 2026-04-23

This release transitions the landing page to Indonesian, adds news card images, and optimizes MCP timeouts.

<details>
<summary>Task commit - <code>8ae2877</code> - <code>fix: optimize MCP timeouts and refactor Section 2 news card layout</code></summary>

- Increased MCP server timeouts to prevent request timeout errors.
- Updated Section 2 news cards with full-width images and no fixed height.
- Removed dashed borders and added backdrop blur effect to content sections.

</details>

<details>
<summary>Task commit - <code>bff43ce</code> - <code>feat: add news card images for section 2</code></summary>

- Added `news-topup-packs.png` and `news-weekend-event.png` assets.
- Integrated image placeholders into Section 2 news card structure.
- Updated asset generation prompts for consistency.

</details>

<details>
<summary>Task commit - <code>532dffd</code> - <code>feat: disable i18n and translate landing page to Indonesian</code></summary>

- Disabled dynamic i18n loading in favor of static Indonesian text.
- Translated all landing page content (Hero, News, Store badges) to Bahasa Indonesia.
- Simplified `i18n-bootstrap.js` and `language.js` logic.

</details>

### Added

- **News Images**: High-resolution assets for Section 2 news cards.
- **Indonesian Content**: Full translation of landing page copy.

### Changed

- **MCP Configuration**: Increased timeouts for more stable tool integration.
- **Card Layout**: Refactored Section 2 cards for better visual flow with images.

### Fixed

- **Request Timeouts**: Resolved MCP connection issues during development.

## [1.6.0-beta.6] - 2026-04-22

This release implements the Section 2 Latest News wireframe, refines navbar styling, and standardizes CTA button text.

<details>
<summary>Task commit - <code>3869a85</code> - <code>feat: implement Section 2 Latest News wireframe structure</code></summary>

- Added 3 news cards with image, date, title, and excerpt placeholders.
- Implemented CSS for news card grid layout with wireframe styling.
- Added i18n translations for EN and ID locales with dummy news items.

</details>

<details>
<summary>Task commit - <code>bec69ec</code> - <code>refactor: replace Section 2 Portal Lanes with Latest News wireframe</code></summary>

- Changed Section 2 content from Portal Lanes to Latest News.
- Updated i18n translations for EN (Latest News) and ID (Berita Terbaru).
- Removed background gradient from `.section-updates` for transparency.

</details>

<details>
<summary>Task commit - <code>5af36d8</code> - <code>docs: update reference links and implement Section 2 wireframe</code></summary>

- Added 28 categorized reference links to technical design documentation.
- Implemented Section 2 (Portal Lanes) wireframe mode with dashed borders.
- Maintained grid layout structure for future implementation.

</details>

<details>
<summary>Task commit - <code>c125914</code> - <code>feat: refine navbar and hero tagline styling</code></summary>

- Navbar active state: solid blue background, white border, scale 1.05.
- Hero tagline: adjusted to single line, raised position with negative margin.
- Removed text-shadow for cleaner navbar appearance.

</details>

<details>
<summary>Task commit - <code>726e8a4</code> - <code>feat: update navbar active state styling</code></summary>

- Inactive links: transparent background, white border, solid white text.
- Active link: solid blue (#00c4ff), white border, scale 1.05.
- Top Up button: transparent with yellow border.

</details>

<details>
<summary>Task commit - <code>c68da2d</code> - <code>feat: change primary CTA button text to Top Up</code></summary>

- Replaced placeholder [Primary CTA] with "Top Up".
- Aligns with website function as direct top-up portal.

</details>

<details>
<summary>Task commit - <code>8187675</code> - <code>fix: adjust store badge size and remove wireframe border</code></summary>

- Set fixed width 200px and height 68px for both store badges.
- Changed object-fit to `contain` to prevent image cropping.
- Removed yellow wireframe border from store badges.

</details>

### Added

- **Section 2 Wireframe**: Latest News grid layout with 3 placeholder cards.
- **Reference Docs**: 28 categorized links to official game portals and publisher sites.

### Changed

- **Navbar Styling**: Refined active/inactive states with solid blue highlights.
- **CTA Button**: Updated primary button text to "Top Up".
- **Store Badges**: Standardized sizing and removed wireframe borders.

### Fixed

- **Hero Tagline**: Adjusted positioning for better single-line readability.
- **Badge Display**: Prevented image distortion by using `object-fit: contain`.

## [1.6.0-beta.6] - 2026-04-20

This release focuses on refining the hero section layout, enlarging the MC Izan character, and adding responsive testing infrastructure.

<details>
<summary>Task commit - <code>9e3d3c3</code> - <code>fix: restore page visibility by adding language.js and improve i18n fallback</code></summary>

- Added missing `language.js` to fix stuck `i18n-pending` state.
- Reduced i18n fallback timeout from 2.5s to 1s for faster rendering.
- Added official Google Play & App Store badges from guidelines.

</details>

<details>
<summary>Task commit - <code>f65d7a2</code> - <code>feat: add responsive testing infrastructure with multi-viewport Playwright and Lighthouse CI</code></summary>

- Added desktop, tablet, and mobile viewport configurations.
- Setup Lighthouse CI for automated performance audits.
- Implemented responsive test specs with screenshots and assertions.

</details>

<details>
<summary>Task commit - <code>c1de1d8</code> - <code>fix: standardize store badge sizing and responsiveness</code></summary>

- Applied fluid sizing with `clamp()` for consistent scaling.
- Switched to transparent SVG badges for better integration.

</details>

<details>
<summary>Task commit - <code>676ecfb</code> - <code>chore: update gitignore to exclude large asset files and test artifacts</code></summary>

- Excluded large Apple/Google asset directories (478MB total).
- Ignored screenshot and Lighthouse CI report folders.

</details>

<details>
<summary>Task commit - <code>4e4c948</code> - <code>fix: update tagline and document web top-up feature scope</code></summary>

- Updated tagline to list actual products: diamonds, coins, skins, subscription.
- Removed game lore references from web copy for functional clarity.

</details>

<details>
<summary>Task commit - <code>650bd9e</code> - <code>feat: remove hero character scroll animation</code></summary>

- Deleted `hero-character-parallax.js` and related coordination logic.
- Simplified `snap-nav.js` to basic scroll behavior without blocking.

</details>

<details>
<summary>Task commit - <code>65720ba</code> - <code>feat: enlarge MC Izan and adjust hero section layout</code></summary>

- Increased MC size to 130% max-width and 130vh max-height on desktop.
- Expanded character zone to 50% width with flex-end alignment.
- Enlarged game title to `clamp(350px, 55vw, 520px)`.

</details>

<details>
<summary>Task commit - <code>4c41a91</code> - <code>style: reposition hero icons to avoid MC overlap and improve layout</code></summary>

- Adjusted floating icon positions to prevent visual conflict with MC.
- Improved vertical spacing and alignment in the hero section.

</details>

<details>
<summary>Task commit - <code>6795795</code> - <code>fix: adjust MC character position higher in hero section</code></summary>

- Moved MC character upward to optimize composition and readability.
- Refined CSS transforms for better cross-device consistency.

</details>

### Added

- **Responsive Testing**: Multi-viewport Playwright and Lighthouse CI integration.
- **Official Badges**: Standardized Google Play and App Store assets.

### Changed

- **Hero Layout**: Enlarged MC Izan and game title for stronger visual impact.
- **Tagline**: Shifted from lore-based to product-focused messaging.
- **Git Ignore**: Excluded large binary assets and generated reports.

### Fixed

- **Page Visibility**: Resolved `i18n-pending` stuck state by restoring `language.js`.
- **Store Badges**: Standardized sizing and responsiveness for app store links.
- **MC Positioning**: Fine-tuned character placement to avoid UI overlap.

## [1.6.0-beta.6] - 2026-04-18

This release focuses on refining the hero section layout, enlarging the MC Izan character, and adding responsive testing infrastructure.

<details>
<summary>Task commit - <code>9e3d3c3</code> - <code>fix: restore page visibility by adding language.js and improve i18n fallback</code></summary>

- Added missing `language.js` to fix stuck `i18n-pending` state.
- Reduced i18n fallback timeout from 2.5s to 1s for faster rendering.
- Added official Google Play & App Store badges from guidelines.

</details>

<details>
<summary>Task commit - <code>f65d7a2</code> - <code>feat: add responsive testing infrastructure with multi-viewport Playwright and Lighthouse CI</code></summary>

- Added desktop, tablet, and mobile viewport configurations.
- Setup Lighthouse CI for automated performance audits.
- Implemented responsive test specs with screenshots and assertions.

</details>

<details>
<summary>Task commit - <code>c1de1d8</code> - <code>fix: standardize store badge sizing and responsiveness</code></summary>

- Applied fluid sizing with `clamp()` for consistent scaling.
- Switched to transparent SVG badges for better integration.

</details>

<details>
<summary>Task commit - <code>676ecfb</code> - <code>chore: update gitignore to exclude large asset files and test artifacts</code></summary>

- Excluded large Apple/Google asset directories (478MB total).
- Ignored screenshot and Lighthouse CI report folders.

</details>

<details>
<summary>Task commit - <code>4e4c948</code> - <code>fix: update tagline and document web top-up feature scope</code></summary>

- Updated tagline to list actual products: diamonds, coins, skins, subscription.
- Removed game lore references from web copy for functional clarity.

</details>

<details>
<summary>Task commit - <code>650bd9e</code> - <code>feat: remove hero character scroll animation</code></summary>

- Deleted `hero-character-parallax.js` and related coordination logic.
- Simplified `snap-nav.js` to basic scroll behavior without blocking.

</details>

<details>
<summary>Task commit - <code>65720ba</code> - <code>feat: enlarge MC Izan and adjust hero section layout</code></summary>

- Increased MC size to 130% max-width and 130vh max-height on desktop.
- Expanded character zone to 50% width with flex-end alignment.
- Enlarged game title to `clamp(350px, 55vw, 520px)`.

</details>

### Added

- **Responsive Testing**: Multi-viewport Playwright and Lighthouse CI integration.
- **Official Badges**: Standardized Google Play and App Store assets.

### Changed

- **Hero Layout**: Enlarged MC Izan and game title for stronger visual impact.
- **Tagline**: Shifted from lore-based to product-focused messaging.
- **Git Ignore**: Excluded large binary assets and generated reports.

### Fixed

- **Page Visibility**: Resolved `i18n-pending` stuck state by restoring `language.js`.
- **Store Badges**: Standardized sizing and responsiveness for app store links.
- **Scroll Animation**: Removed complex parallax coordination that blocked scrolling.
- **Icon Overlap**: Repositioned floating elements to avoid character collision.

## [1.6.0-beta.6] - 2026-04-17

This release implements a 4-section scroll snap wireframe layout with arcade-style visual design and enhanced navigation animations.

<details>
<summary>Task commit - <code>bd14ff3</code> - <code>feat: add scroll snap wireframe layout</code></summary>

- Implemented 4-section full-page scroll snap structure.
- Added `snap-layout.css` with mandatory y-axis snapping.
- Created wireframe placeholders for Hero, Updates, Commerce, and Community sections.

</details>

<details>
<summary>Task commit - <code>865ff83</code> - <code>feat: enhance scroll snap navigation and add content animations</code></summary>

- Moved navigation buttons to horizontal bottom-center layout.
- Added slide-in animation for button appearance/disappearance.
- Implemented fade-in and slide-up animations for section content.
- Added zig-zag layout pattern (left-right alternating sections).

</details>

<details>
<summary>Task commit - <code>1ced99a</code> - <code>fix: resolve scroll snap and button animation inconsistencies</code></summary>

- Fixed multi-scroll requirement by adding `scroll-snap-stop: always`.
- Ensured consistent slide-in animations for both prev and next buttons.
- Resolved animation conflicts between inline styles and class-based animations.

</details>

<details>
<summary>Task commit - <code>2484322</code> - <code>feat: add landing page skeleton and arcade-style mockup</code></summary>

- Implemented hero section with chunky 3D buttons and parallax background support.
- Created update cards, pack bundles, and social links placeholders.
- Applied arcade-style visual design with rounded corners and bold shadows.
- Removed Section 1 background to enable transparent parallax integration.

</details>

### Added

- **Scroll Snap Wireframe**: 4-section full-page layout with mandatory axis snapping.
- **Arcade Visual Style**: Chunky 3D buttons, bold shadows, and vibrant color palette.
- **Zig-Zag Layout**: Alternating left-right content positioning for dynamic flow.
- **Content Animations**: Fade-in and slide-up effects for section entry.

### Changed

- **Navigation Layout**: Moved controls to horizontal bottom-center position.
- **Button Feedback**: Added bounce and pulse animations for tactile interaction.

### Fixed

- **Scroll Snapping**: Resolved issue requiring multiple scrolls to change sections.
- **Animation Conflicts**: Fixed overlapping inline and class-based style transitions.

## [1.6.0-beta.6] - 2026-04-16

This release introduces a shared landing navbar, reorganizes the project structure for better maintainability, and removes unused documentation and configuration files.

<details>
<summary>Task commit - <code>c4cdabf</code> - <code>feat(landing): wire home shell and diagonal motion</code></summary>

- Mounted frontend runtime from public index.
- Attached hero shell parallax entrypoint.
- Changed landing background motion to left-down diagonal.
- Updated landing art references and rebuilt UI bundle.

</details>

<details>
<summary>Task commit - <code>f31a793</code> - <code>feat(nav): add shared landing navbar</code></summary>

- Added dedicated `portal-nav.css` and `portal-nav.js` for landing navigation.
- Implemented responsive navbar with mobile menu support.

</details>

<details>
<summary>Task commit - <code>b8c6144</code> - <code>fix: improve navbar UI consistency and remove duplicate styles</code></summary>

- Removed box-shadow effects for cleaner flat design.
- Standardized navbar styling across pages.

</details>

<details>
<summary>Task commit - <code>a72c6b9</code> - <code>refactor(templates): remove language selector from admin and dashboard pages</code></summary>

- Removed language selector dropdowns from admin, dashboard, and info pages.
- Kept language switching functionality via other means.

</details>

<details>
<summary>Task commit - <code>666e560</code> - <code>fix(navbar): unify button colors and fix Help button styling</code></summary>

- Standardized all primary nav buttons to dark blue (#00aeef).
- Fixed Help button appearing transparent by adding `/help` path to primary links.

</details>

<details>
<summary>Task commit - <code>5aa75fa</code> - <code>refactor(navbar): clean up navbar code and remove unused classes</code></summary>

- Removed `classifyLinks()` function in favor of static HTML classes.
- Deleted unused CSS variables and dead code (reduced JS by 33%).

</details>

<details>
<summary>Task commit - <code>dbe0949</code> - <code>chore: remove unnecessary files and documentation</code></summary>

- Deleted unused `.sixth/`, `.spec/`, and Vercel configs.
- Removed duplicate docs (DEPLOYMENT.md, SECURITY.md, etc.) reducing 2,800+ lines.

</details>

<details>
<summary>Task commit - <code>45fd891</code> - <code>refactor: reorganize project structure and remove unused files</code></summary>

- Organized `public/js` into `core/`, `features/`, `utils/` subdirectories.
- Organized `public/css` into `core/`, `features/`, `legacy/` subdirectories.
- Moved root docs to `docs/` folder and removed unused skills.
- Truncated large log files and cleaned empty directories.

</details>

<details>
<summary>Task commit - <code>2af0d1d</code> - <code>fix: correct asset paths in legacy CSS after reorganization</code></summary>

- Fixed background image and font paths in `css/legacy/style.css`.
- Ensured assets load correctly from new subdirectory structure.

</details>

### Added

- **Shared Landing Navbar**: Dedicated navigation component with responsive mobile menu.
- **Diagonal Motion**: Updated hero background animation to left-down diagonal movement.

### Changed

- **Project Structure**: Reorganized JS and CSS into logical subdirectories (`core`, `features`, `legacy`).
- **Documentation Cleanup**: Removed 2,800+ lines of duplicate or unused documentation.
- **Navbar Refinement**: Unified button colors and removed dynamic link classification.

### Fixed

- **Asset Paths**: Corrected broken background and font references after directory reorganization.
- **Help Button**: Fixed transparency issue by properly classifying the `/help` route.

## [1.6.0-beta.6] - 2026-04-13

This release focuses on comprehensive project cleanup, dependency optimization, and restoring livereload for a smoother development workflow.

<details>
<summary>Task commit - <code>97e59be</code> - <code>chore: cleanup unused files and streamline project structure</code></summary>

- Removed `.npm-cache` directory (182MB) and legacy `.trae/skills`.
- Deleted test artifacts, debug screenshots, and generated output files.
- Added payment method icons (Visa, Mastercard, PayPal).

</details>

<details>
<summary>Task commit - <code>783590c</code> - <code>refactor: remove redundant dependencies and optimize dev workflow</code></summary>

- Removed 34 unused packages including `livereload`, `sass`, and `mysql2` (~15MB reduction).
- Simplified dev server from 3 processes to 2 (nodemon + Vite HMR).
- Enhanced `/health` endpoint with uptime, environment, and version info.

</details>

<details>
<summary>Task commit - <code>1d86b90</code> - <code>fix(livereload): restore auto-refresh for development mode</code></summary>

- Re-enabled livereload script injection for HTML routes during development.
- Restored browser auto-refresh functionality for CSS and HTML changes.

</details>

<details>
<summary>Task commit - <code>0464e7e</code> - <code>refactor: comprehensive project cleanup and livereload integration</code></summary>

- Removed deprecated landing page, old tests, and unused scripts (5700+ lines deleted).
- Integrated livereload middleware for automatic browser refreshes.
- Cleaned up dead code in controllers, routes, and utility functions.
- Updated UI components and removed legacy portal navigation styles.

</details>

### Added

- **Payment Icons**: Added official Visa, Mastercard, and PayPal SVG icons.
- **Health Endpoint**: Enhanced `/health` route with detailed system status.
- **Visual Verification**: Added Lingma command for visual regression testing.

### Changed

- **Dependency Cleanup**: Reduced dependency tree by 34 packages for faster installs.
- **Dev Workflow**: Simplified `npm run dev` to use only nodemon and Vite HMR.
- **Project Structure**: Removed 5700+ lines of deprecated code and legacy files.
- **CSS Architecture**: Moved to Tailwind-based styling, removing legacy Sass compilation.

### Fixed

- **Livereload**: Restored auto-refresh functionality that was lost during previous refactoring.
- **Vertical Align Warnings**: Suppressed CSS base layer warnings in the build output.

## [1.6.0-beta.6] - 2026-04-12

This release introduces a wireframe mode for layout validation, implements a scroll-snap navigation system, and adds comprehensive production environment configurations.

<details>
<summary>Task commit - <code>d446912</code> - <code>chore(release): bump version to 1.6.0-beta.6</code></summary>

- Updated version across package.json, openapi.js, and landing-data.js.
- Prepared codebase for wireframe mode feature release.

</details>

<details>
<summary>Task commit - <code>d571a8d</code> - <code>feat(landing): implement wireframe mode for layout validation</code></summary>

- Stripped all content and media assets to isolate structural layout.
- Added wireframe placeholder system with dashed gold borders and diagonal stripe patterns.
- Optimized section spacing with `clamp(48px, 6vw, 80px)` for better breathing room.
- Validated responsive breakpoints at 1120px, 980px, 720px, and 560px.
- Targeted UI/UX validation for children and teenagers audience.

</details>

<details>
<summary>Task commit - <code>8e65b0b</code> - <code>docs(changelog): add 1.6.0-beta.6 release notes</code></summary>

- Documented wireframe mode implementation details and design goals.
- Listed all responsive breakpoint optimizations and technical specifications.

</details>

<details>
<summary>Task commit - <code>f48029f</code> - <code>chore(build): rebuild portal-ui.css with Tailwind v4.2.2</code></summary>

- Auto-generated CSS rebuild from Vite/Tailwind build process.
- Updated minified Tailwind utilities and custom component styles.

</details>

<details>
<summary>Task commit - <code>06107ca</code> - <code>feat(config): add production environment and development automation configs</code></summary>

- Added `.env.production.example` with comprehensive production settings.
- Created specialized agents and commands for development automation.
- Implemented database reset, top-up flow testing, and deployment validation commands.
- Established project rules, security standards, and architecture patterns.

</details>

<details>
<summary>Task commit - <code>9db5c8a</code> - <code>feat(landing): implement scroll snap navigation system</code></summary>

- Added scroll snap container with smooth scrolling behavior.
- Implemented navigation dots with active state indicators and animations.
- Added keyboard navigation support with arrow keys and page controls.
- Created footer toggle button with smooth expand/collapse functionality.
- Converted landing page to dynamic content loading shell.

</details>

### Added

- **Wireframe Mode**: Content-agnostic layout validation system with placeholder dimensions.
- **Scroll Snap Navigation**: Native CSS scroll-snap with navigation dots and keyboard controls.
- **Production Configs**: Comprehensive `.env.production.example` with JWT, DB, and payment settings.
- **Dev Automation**: Specialized commands for migration, testing, and deployment validation.

### Changed

- **Landing Structure**: Converted to empty shell with dynamic content loading.
- **Footer Positioning**: Fixed bottom positioning with scrollable content area.
- **Copyright Update**: Changed from Rakhasa Team to Wonder World Host Ltd.
- **Responsive Layout**: Optimized grid configurations for portal lanes and catalog.

### Technical Details

- Wireframe placeholders use semi-transparent white background with 2px dashed borders.
- Diagonal stripe pattern via `repeating-linear-gradient` at 45deg.
- Scroll snap sections aligned to full viewport height.
- Hidden default browser scrollbar across all browsers.

## [1.6.0-beta.5] - 2026-04-11

This release focuses on optimizing the landing hero performance by replacing GSAP with a lightweight vanilla JavaScript implementation and updating the portal's visual design based on official game benchmark analysis.

<details>
<summary>Task commit - <code>8136abf</code> - <code>docs: add official game portal benchmark analysis</code></summary>

- Added comprehensive benchmark document analyzing 12 official game portals.
- Established visual direction towards a playful, mobile-first official portal.
- Consolidated previous reference analyses into one source of truth.

</details>

<details>
<summary>Task commit - <code>4711704</code> - <code>feat(portal): update landing and portal pages with new design and content</code></summary>

- Replaced old hero slider with new portal UI components.
- Updated landing page structure to include lanes, signal, update, and CTA sections.
- Removed outdated reference documents and legacy hero slider script.
- Adjusted browser audit and e2e tests to match new landing structure.

</details>

<details>
<summary>Task commit - <code>aa2e973</code> - <code>refactor(hero): replace GSAP parallax with lightweight vanilla JS</code></summary>

- Removed GSAP + ScrollTrigger dependency from hero animation.
- Implemented pure vanilla JS infinite horizontal scroll with tile recycling.
- Increased tile count from 3 to 5 for seamless loop.
- Achieved 45% bundle size reduction (248KB → 135KB).
- Respects `prefers-reduced-motion` media query.

</details>

### Added

- **Official Game Portal Benchmark**: Comprehensive analysis of 12 official game portals to guide visual direction.
- **Vanilla JS Parallax**: Custom infinite scroll implementation replacing heavy GSAP library.

### Changed

- **Portal Design**: Updated landing and portal pages with new visual style and content structure.
- **Performance Optimization**: Reduced bundle size by 45% through dependency removal.
- **Hero Animation**: Switched to GPU-accelerated transforms with constant 32-second loop speed.

### Fixed

- **Memory Leaks**: Added proper cleanup on reinitialization to prevent memory leaks in hero animation.
- **Visual Gaps**: Eliminated visible gaps or jumps in infinite scroll through improved tile recycling.

## [1.6.0-beta.4] - 2026-04-10

This release stabilizes the landing hero parallax after the `1.6.0-beta.4` hero refresh. The
goal of this cut is narrower than the previous hero redesign: keep the stripped download-first
hero, preserve the local layered background assets, and remove the visible reset or blink that
appeared when the parallax loop snapped back to its origin.

<details>
<summary>Task commit - <code>b72b86f</code> - <code>fix(hero): stabilize parallax loop and layer depth</code></summary>

- Corrected the visual depth model so `Mountain_1` is treated as the nearest mountain layer and
  `Mountain_4` as the farthest.
- Reduced `Hills_2` height and kept `Hills_1` as the closest foreground reference layer.
- Replaced the old `background-position` repeat loop with recycled `A/B/C` image tiles per
  parallax layer so layers wrap continuously instead of resetting in one visible jump.
- Added `Hills_1` debug tiles (`A` red, `B` blue, `C` normal) to inspect the recycle path while
  using the same wrap model for sky, mountains, and hills.
- Regenerated the active landing bundle so the shipped page now uses the recycled-tile parallax
  runtime.

</details>

<details>
<summary>Task commit - release sync for <code>v1.6.0-beta.5</code></summary>

- Bumped the project marker from `1.6.0-beta.4` to `1.6.0-beta.5`.
- Synced the release marker across package metadata, README, OpenAPI, landing or portal shell
  data, visible locale copy, landing release data, cache-busting references, and this changelog.
- Cut tag `v1.6.0-beta.5` from the synchronized `develop` state.

</details>

### Changed

- **Hero Parallax Runtime**: Every hero background layer now loops through recycled image tiles
  instead of restarting the whole background-position track.
- **Layer Depth Alignment**: Mountain depth and speed order now match the asset stack where
  `Mountain_1` sits in front of `Mountain_4`.
- **Foreground Proportion Tuning**: `Hills_2` was reduced again so the foreground stack does not
  overpower the logo and store badges.
- **Runtime Release Marker Sync**: Public release strings and hero asset cache-busting now point to
  `1.6.0-beta.5`.

### Fixed

- **Parallax Blink On Loop Reset**: The visible blink caused by all parallax backgrounds jumping
  back to origin at the end of a cycle has been removed by switching to recycled `A/B/C` tiles.
- **Hero Layer Order Drift**: Mountain ordering no longer runs backward relative to the intended
  art depth.

## Repository Reconciliation Note - 2026-04-10

- The last pushed product-branch update on Git Rakhasa before this documentation reconciliation is `origin/develop` at commit `42ca21c` (`2026-04-09 09:52 +0700`).
- Local commits `8b2b455` and `68bfc48` diverged from that branch tip and were never pushed.
- There is no canonical Git Rakhasa repository commit on `2026-04-08`; the stash checkpoints
  `1af7143` and `501f745` belong to local workspace recovery only and are not part of remote
  branch history.
- The pre-rewrite branch state was archived to `backup/develop-pre-rewrite-20260410` before `develop` was normalized.
- Tag `v1.6.0-beta.4` was normalized on `2026-04-10` to point at commit `42ca21c`, matching the pushed Git Rakhasa branch update.

## Git Rakhasa Commit Index - 2026-04-05 to 2026-04-10

<details>
<summary>2026-04-05 - 5 commit pushed ke Git Rakhasa</summary>

- `04badcd` `chore(tooling): sync vendors and stabilize dev watch`
  - Sinkronkan vendor browser dan stabilkan loop rebuild lokal.
- `5d3445f` `feat(portal): expand vue shells across core pages`
  - Perluas shell Vue ke login, dashboard, top-up, admin, dan halaman info.
- `5a64299` `chore(release): document 1.6.0-beta.2 rollout`
  - Rapikan catatan rollout `1.6.0-beta.2`.
- `5e1eb5f` `fix(audit): harden page asset delivery`
  - Tutup gap asset delivery untuk halaman publik dan audit browser.
- `1007855` `feat(toggle:landing-refresh:on): simplify landing/topup UX flow and cut 1.6.0-beta.3`
  - Ringkas flow landing/top-up dan aktifkan marker kerja `1.6.0-beta.3`.

</details>

<details>
<summary>2026-04-06 - 2 commit kanonik pushed ke Git Rakhasa sesudah rewrite histori</summary>

- `ad027a8` `feat(portal): ship stage-1 portal rollout batch`
  - Satukan route minimum stage 1, tujuh SKU resmi, account/dashboard flow, order tracking,
    landing profesional, serialization bundle-aware, closure drift katalog/order/wallet/audit,
    dan polish asset-loading/motion/responsive scan ke satu commit batch yang benar-benar membawa
    perubahan tree.
- `a93af96` `docs: sync changelog and timeline for 2026-04-05 and 2026-04-06`
  - Sinkronkan changelog dan timeline untuk 5-6 Apr sesudah batch portal stage 1 selesai.
- Histori lama `033d03a -> 5f97ca6` diarsipkan ke branch backup karena seluruh marker setelah
  `033d03a` memakai tree yang identik dan tidak membawa delta file tambahan.

</details>

<details>
<summary>2026-04-08 - tidak ada commit branch di Git Rakhasa</summary>

- Tidak ada commit kanonik ke `origin/develop`.
- Checkpoint workspace lokal melalui stash `1af7143` dan `501f745` bukan bagian dari histori Git
  Rakhasa.

</details>

<details>
<summary>2026-04-09 - 1 commit pushed ke Git Rakhasa</summary>

- `42ca21c` `feat(landing): upgrade hero section with GSAP animations and layout improvements`
  - Upgrade hero ke loop GSAP, sprite animation, layout hero baru, CTA chunky, badge store resmi,
    cache-busting asset, dan animation guide.
  - Commit ini menambah `frontend/animations/landing.js`, `docs/frontend/animation-guide.md`,
    `public/assets/characters/run/izan_run.gif`, lalu merombak `public/css/landing.css`,
    `public/index.html`, `public/js/landing-renderer.js`, dan bump versi ke `1.6.0-beta.4`.
  - Branch metadata ikut bergerak ke `1.6.0-beta.4`; parity tag diselesaikan pada `2026-04-10`
    dengan memindahkan `v1.6.0-beta.4` ke commit yang sama.

</details>

<details>
<summary>2026-04-10 - batch rekonsiliasi histori dan stabilisasi hero dipush ke Git Rakhasa</summary>

- `1c8fd38` `docs(history): normalize rewritten develop timeline`
  - Menormalkan histori `develop` sesudah audit divergence lokal vs remote dan rewrite commit
    kanonik sebelumnya.
- `b72b86f` `fix(hero): stabilize parallax loop and layer depth`
  - Menyetel ulang depth mountain atau hills, mengecilkan `Hills_2`, dan mengganti loop parallax
    hero ke tile recycle `A/B/C` agar tidak blink saat reset.
- Release sync `1.6.0-beta.5`
  - Marker versi, changelog, dan tag release baru disinkronkan dari state branch yang sudah
    distabilkan.

</details>

## [1.6.0-beta.4] - 2026-04-09

This release note matches the Git Rakhasa branch update at commit `42ca21c`. On `2026-04-10`, tag `v1.6.0-beta.4` was moved to this commit so branch and tag now describe the same shipped hero update.

### Changed

- **Hero GSAP Upgrade**: The pushed branch moved the landing hero to GSAP-based background loops, added sprite-driven MC animation, and revised the hero layout around a stronger arcade-style CTA composition.
- **Hero Asset Wiring**: Cache-busting asset references, the generated `izan_run.gif`, and the new animation guide were introduced as part of the pushed branch update.
- **Branch And Tag Parity**: `package.json` and public release labels on the pushed branch were bumped to `1.6.0-beta.4`; pada `2026-04-10`, tag release yang sama dipindah ke commit ini.

## [Local Experiments / Not Pushed] - 2026-04-09

These notes cover the local-only commits `8b2b455` and `68bfc48`. They are intentionally separated from tagged releases because they never reached Git Rakhasa.

### Local commit `8b2b455`

- **Bilingual Hero Rewrite**: The hero renderer was rewritten around `landingData.hero` for bilingual title, body, chips, actions, metrics, and highlights.
- **Expanded Hero Runtime**: `hero-animations.js`, stronger overlay treatment, responsive hero layout changes, and trust-card driven rendering were added locally.

### Local commit `68bfc48`

- **Background-Only Hero Experiment**: The previous hero composition was replaced locally by a background-only experiment plus a 3-clone `Hills_1` recycling loop.
- **Local Metadata Drift**: Local metadata drifted further to `1.6.0-beta.6`, alongside copied GSAP vendor files and store badge assets, without a tag or push.

## [Pre-Rewrite Backup Snapshot] - 2026-04-10

This snapshot preserves the pre-rewrite 5-6 Apr documentation narrative that now lives on backup branch `backup/develop-pre-rewrite-20260410`. It exists for audit only; the canonical `develop` history now uses `ad027a8`, `a93af96`, and `42ca21c`.

### 2026-04-05

#### Developed Features

- **Install-Time Vendor Sync**: Added a `postinstall` vendor-copy path so `i18next`, `Font
Awesome`, and `Lenis` browser assets repopulate `public/vendor` automatically after a fresh
  install.
- **Progressive Portal Shell Expansion**: Extended the shared portal shell to `Login`,
  `Dashboard`, `Top Up`, `Admin`, and the public info pages so the main user flow no longer mixes
  detached page layouts.
- **Landing Simplification Pass**: Reworked the landing command deck, lane hierarchy, and CTA flow
  so the first-screen read path is shorter and more direct on desktop and mobile.
- **Release-Aware Public UI Sync**: Synchronized landing data, localized shell copy, smoke
  assertions, and public-facing release labels around the active `1.6.0-beta.3` marker.

#### Fixed Bugs

- **Dev Rebuild Loop**: Stopped the Vite watch pipeline from rebuilding against its own generated
  output and from triggering unnecessary backend restarts during local development.
- **Page Asset Delivery Gaps**: Restored missing public asset delivery paths so dashboard, login,
  top-up, and shared page assets load consistently after a clean install or browser audit run.
- **Admin Runtime Drift**: Repaired admin transaction hydration, localized rerender behavior, and
  shared-nav mounting so the admin surface stays aligned with the main portal shell.
- **Hero Headline Wrap Risk**: Replaced the wrap-prone `ACCOUNT AND ORDERS` hero state with the
  shorter `ACCOUNT FLOW` state for a more stable headline.

#### Configuration Changes

- **Version Marker Sync Without New Cut**: Aligned package metadata, OpenAPI release strings,
  localized release copy, landing release data, README release notes, and smoke expectations to
  the already active `1.6.0-beta.3` marker.
- **Vendor Restore Configuration**: Added install-time asset copy configuration so required browser
  libraries are available in the static runtime without manual setup.

#### Performance Improvements

- **Landing Readability Compression**: Removed heavy decorative treatment from the command deck so
  the first fold is lighter, easier to scan, and less visually noisy.
- **Local Workflow Stability**: Reduced rebuild churn in the dev loop so UI feedback stays faster
  during active frontend work.

### 2026-04-06

#### Developed Features

- **Stage-1 Official Portal Routes**: Completed the minimum public routes `/`, `/topup`, `/login`,
  `/dashboard`, `/orders`, `/orders/:id`, and `/help` as one coherent Anomaly Rush portal flow.
- **Seven-SKU Top-Up Catalog**: Aligned the storefront and backend source-of-truth runtime with the
  exact game product IDs `gems_small`, `gems_standard`, `gems_big`, `gems_mega`,
  `starter_bundle`, `progress_bundle`, and `cosmetic_bundle`.
- **Account Lookup and Dashboard Flow**: Added a cleaner login or account-lookup path, branded
  dashboard wallet presentation, linked order entry points, and profile treatment that reuse local
  game assets.
- **Order Tracking Experience**: Added `/orders`, `/orders/:id`, a user-owned order detail API,
  tracking redirects from create-order, payment reopen support, and order polling for active
  states.
- **Professional Landing Upgrade**: Expanded landing with a stronger branded hero, feature
  highlights, testimonial cards, clearer trust messaging, and a richer contact footer while
  keeping the official game visual language.
- **Bundle-Aware Settlement Serialization**: Extended transaction serialization and wallet grant
  application so mixed coin or gems bundle data is surfaced more clearly through the backend flow.

#### Fixed Bugs

- **Legacy Product-ID Drift**: Removed remaining old `diamond_*` and `portal_pass` assumptions from
  catalog tests and runtime-facing stage-1 flows.
- **Missing Order Surface Coverage**: Closed the gap between create-order and post-payment tracking
  by adding the missing order list/detail pages and the protected order fetch endpoint.
- **Wallet Display Semantics**: Corrected wallet presentation so coin balance and gems are shown in
  the right places instead of being treated like generic currency display.
- **Landing Audit Regressions**: Updated browser smoke and browser-audit expectations to match the
  new professional landing structure, hero controls, and footer content.

#### Configuration Changes

- **Catalog Publication Policy Sync**: Updated the published catalog policy and SKU mapping so the
  stage-1 runtime now exposes the seven imported game-source products as the only live checkout
  path.
- **Route and Audit Configuration Sync**: Extended route wiring, smoke assertions, and browser
  audit checks to cover the new orders pages, footer contact surface, and professional landing
  sections without changing the active version number.

#### Performance Improvements

- **Asset Loading Optimization**: Applied lazy loading and async decoding to non-critical landing,
  testimonial, and feature images while reserving eager loading only for the primary hero assets.
- **Motion and Scroll Polish**: Tightened smooth-scroll fallback behavior, reduced-motion
  compliance, and hover-state transitions so the landing feels smoother without causing navigation
  jitter.
- **Responsive Scan Speed**: Reworked section density and card layout so desktop, tablet, and
  mobile views keep the CTA and trust blocks readable with fewer oversized gaps.

## [1.6.0-beta.3] - 2026-04-05

This April 5 release tightens the landing and top-up reading flow so users can scan the first
screen faster, understand the account path more clearly, and move to checkout with less UI noise.

### Changed

- **Landing Command Deck Simplification**: Reworked command-deck visual treatment to reduce heavy
  decorative effects, keep card hierarchy cleaner, and align the section rhythm with the rest of
  landing.
- **Hero Readability Pass**: Tightened hero title typography so long slide titles stay clearer and
  reduce line-break risk on desktop.
- **Landing and Top-up Flow Compression**: Shortened landing command-deck, landing release copy,
  and top-up guidance so the active path is easier to scan in one pass.
- **Landing Shell Alignment**: Refreshed landing data, landing shell styling, and shared page-shell
  release metadata so the simplified flow stays consistent between the landing surface and the core
  public UI bundle.
- **Release Marker Bump**: Raised release strings and expectations from `1.6.0-beta.2` to
  `1.6.0-beta.3` across package metadata, OpenAPI, locale copy, landing data, shell data, README,
  and smoke assertions.

### Fixed

- **Hero Audit Drift**: Reduced the wrap-prone hero title state (`ACCOUNT AND ORDERS`) by using a
  shorter, clearer title (`ACCOUNT FLOW`) for a more stable desktop headline.

## [1.6.0-beta.2] - 2026-04-05

This release continues the `1.6` frontend rollout after the April 4 foundation cut. The work on
April 5 pushes the new UI layer into more pages, fixes the install and dev workflow regressions
introduced by the new toolchain, and brings the admin surface onto the same shared portal
baseline.

### Added

- **Install-Time Vendor Sync**: Added a `postinstall` vendor-sync step that copies the required
  browser assets for `i18next`, `Font Awesome`, and `Lenis` into `public/vendor`, so a fresh
  `npm install` restores the frontend runtime without manual copying.
- **Info-Page Vue Shells**: Added shared Vue shells for the public info pages (`Help`, `Support`,
  `Terms`, `Privacy`, `Refund`) and routed them through the Vite or Tailwind bundle without
  removing the no-JS fallback HTML.
- **Main-Page Portal Shells**: Added release-aware Vue or Tailwind shells for `Login`,
  `Dashboard`, `Top Up`, and `Admin` so the primary pages now share the same progressive UI
  upgrade path as landing and the public docs pages.

### Changed

- **Release Marker Bump**: Raised package metadata, README release markers, landing release data,
  page-shell release strings, locale version copy, Playwright smoke expectations, and OpenAPI
  docs from `1.6.0-beta.1` to `1.6.0-beta.2`.
- **Admin Baseline Alignment**: Rebuilt the admin page onto the shared portal baseline by adding
  the shared nav, footer, language runtime, bundle CSS or JS, and localized page copy so the
  admin surface is no longer detached from the main portal stack.
- **Language-Aware Vue Shells**: Extended the Vue shells so release cards, info-page heroes, and
  sidebars respond to the current language instead of shipping Indonesian-only shell text.
- **Changelog Separation by Day**: Split the April 4 and April 5 rollout narrative into separate
  release entries so the `1.6` upgrade history now matches the actual day-by-day delivery.

### Fixed

- **`npm run dev` Rebuild Loop**: Stopped the new Vite watch pipeline from rebuilding against its
  own output and from causing backend restarts when frontend assets change, so local development
  now stays stable after the `1.6` toolchain rollout.
- **Page Asset Delivery Hardening**: Hardened dashboard, login, and top-up asset delivery paths,
  added the missing public crawl/runtime support files, and aligned static app serving so browser
  audits no longer trip over missing public assets during the April 5 rollout.
- **Admin Runtime Gaps**: Restored missing admin transaction pagination mount, fixed shared-nav
  hydration on `/admin`, and made admin labels or feedback rerender correctly after a language
  switch.
- **Install Drift After Fresh Clone**: Removed the missing-browser-asset failure mode that
  happened after a clean install when `public/vendor` had not been repopulated yet.

## [1.6.0-beta.1] - 2026-04-04

This release opens the `1.6` line from the stabilized `1.5.0-beta.3` portal snapshot and adds a
modern frontend toolchain without forcing a risky rewrite of the existing Express multipage app.

### Added

- **Restore Point Tag**: Added a dedicated restore marker `backup-v1.5.0-beta.3-20260404` before
  the larger frontend upgrade batch so the pre-`1.6` portal state can be restored cleanly.
- **Modern Frontend Pipeline**: Added a Vite-based UI pipeline with `Vue 3`, `Tailwind CSS 4`, and
  `Sass`, wired to compile into `public/ui` so the existing Express runtime can serve the new
  bundle directly.
- **Landing Command Deck**: Added a language-aware Vue command deck on the landing page with
  tabbed store/account/help views, live release metadata, and a clearer portal-orientation panel.

### Changed

- **Release Marker Bump**: Raised package metadata, landing release strings, localized update copy,
  and OpenAPI docs from `1.5.0-beta.3` to `1.6.0-beta.1`.
- **Development Workflow**: `npm run dev` now runs backend restart, LiveReload, and Vite watch
  together so Vue/Tailwind/Sass changes rebuild into `public/ui` automatically during local work.
- **Project Docs**: Updated `README.md` with the new Node baseline required by Vite and added
  explicit UI build commands for the progressive frontend layer.

## [1.5.0-beta.3] - 2026-04-04

This release stabilizes the post-beta.2 portal batches. It closes the gap between the
refactored modules and the live browser behavior by restoring missing UI pieces,
reconnecting broken route changes, tightening auth refresh behavior, and aligning
admin and public content with the current product catalog. It also closes the
remaining desktop Lighthouse and deploy-readiness gaps on the public portal, then
finishes the current help/legal guidance surface without cutting a new version marker.

### Added

- **Info Page Layout Contract**: Added a shared `2026-04-info-v1` layout contract for `Help`,
  `Support`, `Terms`, `Privacy`, and `Refund`, documented the locked structure, and added reusable
  test helpers so future revisions must update the contract explicitly before changing the page
  foundation.
- **Auth Browser Preflight Closure**: Added Playwright smoke coverage for dashboard session restore
  after a full page reload and aligned the suite with the current shared-nav routes plus
  `auth_session_v1` browser state.
- **Hero Motion Polish**: Added landing-hero autoplay with pause and resume handling for hover,
  focus, touch, and tab visibility changes, then covered the carousel plus `/update` nav state in
  Playwright smoke.
- **Dedicated UI Modules Activated**: Enabled the split `dashboard-ui`, `landing-renderer`,
  `hero-slider`, `topup-ui`, and `topup-utils` runtime files as active pieces of the app.
- **Dashboard UID Copy Action**: Added the missing challenge copy control to the dashboard UID
  verification panel so the challenge flow works consistently outside top-up.
- **T03 Catalog Policy Runtime**: Added a centralized catalog policy layer that exposes live
  catalog boundaries, pricing and currency rules, bonus publication state, and Airwallex provider
  status mapping from one source of truth.

### Changed

- **Landing Desktop Compaction**: Simplified the `1090x768` landing layout so the hero, signal,
  update, and CTA sections are more compact, smoother, and more generic without oversized cards or
  empty gaps.
- **Help Page Guidance Refresh**: Rebuilt the help page into a tighter desktop-first guidance
  surface with a shorter hero, compact flow pills, a numbered portal-order block, and simpler
  escalation or proof cards that are easier to scan in one pass.
- **Info Page Completion Pass**:
  - Restored the missing quick-nav, quick-action, troubleshooting-matrix, FAQ, and summary-sidebar
    sections on `Help`, `Support`, `Terms`, `Privacy`, and `Refund` so the locale content already
    prepared in runtime actually appears to users.
  - Reworked the static fallback HTML and the live locale copy so the hero text, support guidance,
    and policy summaries read more directly in both Indonesian and English without changing the
    release marker from `1.5.0-beta.3`.
- **Info Page Baseline Lock**:
  - Tagged the five public info pages with a shared layout-version marker so the hero, warning
    banner, quick-nav, action-grid, core cards, matrix mount, FAQ mount, and sidebar stay on one
    stable composition unless the contract is intentionally revised.
  - Extended browser smoke and API contract coverage so both static HTML and locale-driven runtime
    output are checked against the same info-page structure instead of only checking isolated text
    snippets.
- **Landing Flow Stabilization**:
  - Restored floating social links, update action rows, platform badges, and slide-specific hero
    content by reconnecting the renderer to current landing data.
  - Rewrote unclear public copy so the portal explains updates, store access, help, and order
    tracking in direct terms.
- **Top-up and Account Flow**:
  - Reduced duplicate auth refresh calls and improved route prefetch coverage to make page
    switches feel more stable.
  - Let the modular dashboard renderer own account, UID, and transaction presentation again.
  - Kept dashboard and top-up refresh states visible during reloads, and forced shared nav plus
    button labels to stay on one line to reduce layout jitter.
- **T03 Catalog Closure**:
  - Limited live checkout to `diamond_100` and `diamond_550`, while keeping `portal_pass`,
    `rift_vip`, `clean_run`, and `bundle_starter` as roadmap-only SKUs outside the active catalog.
  - Published explicit Phase 1 pricing, IDR-only currency rules, live bonus totals, and
    first-purchase bonus visibility in product API responses and order metadata.
  - Extended transaction serialization and OpenAPI so payment provider status detail,
    catalog version, bonus policy, and grant breakdown are visible in user and admin flows.
- **Top-up Surface Clarity**: Added live grant summaries and bonus-policy notes to the top-up
  product cards so the checkout UI shows what is granted now versus what remains published-only.
- **Admin Surface**: Restored backward-compatible overview payload fields and removed timing issues
  that could leave transaction panels in a stale loading state.
- **Content and Locale Cleanup**: Simplified top-up, login, dashboard, help, support, privacy,
  terms, and refund copy so the portal is easier to scan in one pass, then connected page titles,
  meta descriptions, and quick-guidance cards to locale-aware runtime text.
- **Navigation Shell Cleanup**:
  - Flattened the shared navbar into one primary shell by removing the nested card treatment on
    the brand block and nav-link group, while keeping a lighter language control and a single clear
    accent action.
  - Standardized navbar shell, link, and language-control metrics across landing, top-up, login,
    dashboard, and help or legal pages so page changes no longer shift nav height, padding, or
    corner radius.
- **Public Bootstrap Weight Reduction**:
  - Deferred shared i18n and public runtime scripts across landing, top-up, login, dashboard,
    and help or legal pages so first paint is less blocked by head scripts.
  - Replaced the heavy `flag-icons` dependency with lightweight built-in `ID/EN` language badges
    to remove unnecessary CSS from every public page.
  - Self-hosted the shared `Fredoka` and `Nunito` fonts, then preloaded them from local assets so
    public pages no longer depend on late Google Fonts fetches for navbar text metrics.
- **Landing Performance Pass**:
  - Converted the landing hero backgrounds to WebP, preloaded the first hero asset, and removed
    the download-badge strip from the hero so the first screen is lighter and easier to scan.
  - Delayed Lenis boot and route warming until after initial load so motion and prefetch behavior
    no longer compete with first-render work.
- **Public Surface Simplification**:
  - Reduced landing clutter by removing the extra hero guidance block, one of the secondary CTA
    buttons, and the oversized three-card "how it works" treatment in favor of a short step list,
    while keeping the social rail as a compact desktop-only control.
  - Removed repetitive top-up header chips, overview cards, and checkout tags so the store focuses
    on account, package selection, payment, and order status only.
  - Removed dashboard guidance cards and extra login explainer blocks so those pages focus on the
    primary actions instead of repeating the same portal rules.
  - Collapsed help, support, terms, privacy, and refund pages into a simpler single-column reading
    flow by removing hero pills and redundant sidebars.
- **Scrollbar Theme Alignment**: Applied a shared dark-gold scrollbar theme across public pages so
  the browser chrome matches the portal palette instead of falling back to default system styles.

### Fixed

- **OpenAPI Warning Noise**: Suppressed the `DEP0169` `url.parse()` deprecation noise emitted by
  `swagger-jsdoc` dependencies when `/api-docs` is rendered for the first time.
- **Broken Page Navigation**: Fixed landing route interception so clicks to `/topup` and other
  real pages no longer get trapped by section-scroll logic.
- **Carousel Drift**: Fixed hero slides so scene tags, reward tags, and alert cards update with
  the active slide instead of showing stale content.
- **Runtime Errors**: Removed `getCurrentUser is not defined` failures on authenticated pages.
- **Test Contract Drift**: Restored admin overview compatibility and kept draft legal/support
  content aligned with API expectations.
- **Roadmap Checkout Leakage**: Blocked non-live roadmap products from entering the active
  checkout path and rejected unsupported payment methods before order creation.
- **Settlement Metadata Gaps**: Closed missing checkout snapshot fields so payment-state mapping,
  provider event detail, and grant breakdown survive from order creation through settlement.
- **Medium Desktop Collapse**: Stopped landing and info pages from dropping to a single-column
  tablet layout around `1090px`, removed the leftover hero autoplay control, and added browser
  audit coverage for the `1090x786` desktop viewport plus the English top-up surface.
- **Landing Navbar Drift**: Fixed the landing navbar so pointer-based slide changes no longer
  trigger browser scroll jumps that shrink the nav into its compact state.
- **Floating Social Rail Behavior**: Restored the landing social rail, kept it visible from the
  top of the page on desktop, allowed it to compact during scroll, and hid it when the footer
  enters the viewport.
- **Hidden Hero Announcer**: Added a real `visually-hidden` utility so the hero live announcer
  stays available to assistive tech without changing the hero layout after slide changes.
- **Unused Hero Ambient Cleanup**: Removed the unused `hero-portal-signal` ambient element and
  its dead CSS so the landing hero keeps only visible, intentional decoration.
- **Navbar Bootstrap Drift**: Stopped delayed nav mutations by bootstrapping the preferred
  language and nav labels before i18n hydration, syncing the auth link immediately before and
  after session restore, and preventing the navbar from morphing through page view transitions.
- **Navbar Webfont Swap Drift**: Removed the last 1-2 second navbar width shift after page
  changes by replacing external Google Fonts fetches with preloaded local font files, so brand
  labels, nav links, and language controls render with stable text metrics from first paint.
- **Public SEO Drift**: Replaced non-functional support email anchors with plain text placeholders
  so help and legal pages no longer ship uncrawlable links.
- **Asset Noise in Production**: Removed the stale Lenis source-map tail that triggered avoidable
  `404` requests during browser audits.
- **Lighthouse Deploy Gaps**: Closed the landing-page render-blocking and oversized-image issues
  that were holding back the deploy-like desktop audit.
- **Public UI Redundancy**: Removed repeated chips, cards, and low-value helper blocks across
  landing, top-up, login, dashboard, and legal/help pages to reduce noise without changing the
  active checkout and account flows.
- **Info-Page Label Drift**: Fixed the info-page runtime so hero-status labels no longer overwrite
  support values such as contact placeholders or service hours while locale text and launch-scope
  data are being rendered.
- **Info-Page Quick-Nav Drift**: Fixed the locale runtime for `Terms`, `Privacy`, and `Refund` so
  the quick-nav keeps the same five-link structure as the static HTML instead of collapsing to a
  shorter three-link variant after i18n hydration.

## [1.5.0-beta.2] - 2026-03-30

This release consolidates significant progress in user interface refinement, documentation, and backend hardening. It introduces a comprehensive admin panel, a clearer top-up focus across the portal, and foundational compliance and catalog integrity systems. The user-facing experience is now more polished and aligned with its core function as a web store.

### Added

- **Admin Panel**: A new `/admin` page for monitoring users, wallets, orders, and audit logs, including operational controls for user management and mock settlement.
- **Catalog Integrity System**: Introduced automated tests (`test/catalog.test.js`) and documentation (`docs/t03-catalog-source-of-truth.md`) to ensure consistency between the product catalog, SKU maps, and API definitions.
- **Compliance & Legal Foundation**: Shipped initial drafts for `Terms`, `Privacy`, and `Refund` pages. Added `T02` documentation defining Phase 1 compliance boundaries and identifying owner-dependent blockers.
- **Password Hashing Upgrade**: Implemented a new password utility using modern `crypto.scrypt` while maintaining login compatibility for legacy `bcrypt` hashes via a rehash-on-login mechanism.

### Changed

- **Portal Refocus**: The entire application has been refocused to prioritize the top-up workflow. Decorative UI elements (e.g., mission boards, anomaly trackers) have been removed in favor of a clear, functional web store experience.
- **UI/UX Polish**:
  - The landing page's "Update" section was redesigned into a detailed release board.
  - The user dashboard is simplified to focus on account details, wallet balance, and transaction history.
  - Navigation and visual assets were refined across the site for better consistency and a cleaner aesthetic.
- **API & Documentation Alignment**: OpenAPI schemas and examples were updated to match the live product catalog data (`diamond_*` SKUs, IDR currency), ensuring API documentation is accurate.

### Fixed

- **Startup Deprecation**: Eliminated a `url.parse()` deprecation warning by lazy-loading the OpenAPI generator.
- **Internal Tooling**: Corrected outdated API prefixes in the MCP audit helper scripts.
- **Navigation**: Smoothed cross-page navigation and corrected active-state highlighting for landing page sections.

---

<details>
<summary><strong>Expand for Detailed Chronological Log (Mar 28-30)</strong></summary>

Versi **`1.5.0-beta.2`** pertama kali ditandai **2026-03-28**; entri di bawah ini diurutkan **kronologis** (28 → 29 → 30). Tanggal pada judul versi = **perubahan terakhir** yang dicatat untuk rilis ini (**tanpa bump semver** pada tambahan 29–30 Mar).

### 2026-03-28

- Upgraded the landing `Update` section into a clearer release board with one featured release card, quick store-status cards, a tighter update feed, and direct actions to top-up, help, and login.
- Bumped release markers to `1.5.0-beta.2` across package metadata, docs, and OpenAPI so the visible release state matches the current portal batch.
- Synced stale repo audit helpers by fixing the MCP API quick reference prefixes and aligning the browser audit script with the newer `Home / Update / Top Up / Help` navigation model.

<details>
<summary>Detail: Update Board Refresh (2026-03-28)</summary>

- Reframed the update panel around release scanning instead of plain notice cards, so users can understand current store scope, checkout rules, and support availability in one pass.
- Added a featured release card with version marker, key rollout points, and compact metrics for live product scope, account gating, and support readiness.
- Added a quick status strip for official store scope, account-linked checkout, and help/legal availability, then tightened the feed cards into smaller action-oriented notices.
- Added direct action buttons from the update board to top-up, login, and help so the section functions as a control surface instead of a decorative bulletin.

</details>

<details>
<summary>Detail: Audit Sync (2026-03-28)</summary>

- Fixed the MCP API listing helper so it now prints the correct `/api/v1/auth`, `/api/v1/topup`, `/api/v1/users`, `/api/v1/products`, `/api/v1/public`, and `/api/v1/admin` prefixes.
- Added the admin route group to the MCP quick reference output so operational routes are no longer invisible during local audits.
- Updated the browser audit script to validate the current shared-nav model and current `/update` landing behavior instead of older `/jalur`, `/anomali`, and `/sorotan` links that are no longer rendered in shared navigation.

</details>

### 2026-03-29

- Closed the **developer-facing** slice of **T02** documentation by adding **Phase 1 risk boundary** (operational assumptions until owner publishes market, legal entity, and support finality) to `docs/t02-compliance-phase-1-draft-2026-03-28.md`.
- Added **blocker register B1–B7** (legal entity, Phase 1 geography, support channel/hours, refund exceptions, published payment methods/currencies, Airwallex KYB readiness, game backend UID/grant contract) with owning role and impact.
- Updated **T02** draft **Closure Status** and header note; **macro T02** completion remains **blocked on owner decisions** listed in that doc.
- Logged **29 Mar** as **Completed** in `docs/global-topup-project-timeline-2026.csv` and recorded **Sinkronisasi Realisasi 29 Mar 2026** in `docs/global-topup-project-timeline-2026.md`.

<details>
<summary>Detail: T02 risk boundary and compliance blockers (2026-03-29)</summary>

- Risk boundary covers product scope (**Anomaly Rush** portal only), geography placeholders pending `LAUNCH_*` env, Airwallex as primary PSP, login + verified UID requirement, no automatic refunds, and third-party data handling at a high level.
- Blockers B1–B7 are documented for owner/ops follow-up without inventing final legal wording or market lists.
- Timeline CSV notes **no semver bump** for **29–30 Mar** work; shipping marker stays **1.5.0-beta.2**.

</details>

### 2026-03-30

- Shipped **T03 day one**: `docs/t03-catalog-source-of-truth.md` as the Phase 1 **catalog matrix** and rules keeping `src/utils/products.js` aligned with `src/utils/skuMapper.js`; scoped **1–3 Apr** follow-ups (pricing matrix, provider↔order status mapping, checkout metadata closure).
- Introduced `src/utils/catalogIntegrity.js` (`validateCatalogAlignment`) and `test/catalog.test.js`; raised documented automated suite count to **20** tests and synced the **README** snapshot table.
- Refined **OpenAPI** catalog surfaces: `ProductResponse` now exposes **`category`**, and examples use **`diamond_*`** IDs with **IDR** sample prices consistent with `products.js` (including create-order and transaction samples).
- Linked the catalog reference from `docs/landing-data-reference.md`.
- Extended project tracking docs: **28–30 Mar** summary blocks and **30 Mar** CSV row in `docs/global-topup-project-timeline-2026.{md,csv}`, plus Phase 2.5 / **T03** kickoff notes in `docs/worklog-2026-03-28-03-29.md`.
- Patched long-form timeline narrative so the **28 Mar** UI polish, brand asset, and changelog batches are explicitly called out where they were previously only listed in the CSV.

<details>
<summary>Detail: T03 catalog integrity and OpenAPI alignment (2026-03-30)</summary>

- `validateCatalogAlignment` enforces symmetric `id` coverage between the checkout catalog and `SKU_MAP`, and matches `products[].category` to SKU `type`.
- OpenAPI samples were drifting (`gem_*` placeholders); they now mirror live `diamond_*` identifiers used by `/api/v1/products` and order APIs.
- `t03-catalog-source-of-truth.md` records display `amount` vs engine grant amounts for non-currency SKUs to prevent future checkout copy drift.

</details>

</details>

---

## [1.5.0-beta.1] - 2026-03-27

### 2026-03-28

- Completed the owner-independent `T02 Compliance` draft pass with a Phase 1 compliance note, concrete `Terms`/`Privacy`/`Refund` wording, clearer support-boundary copy, and a more honest public `launch-scope` draft state.
- Refocused the portal back to its real Phase 1 job as an official top-up webstore, removing mission-board, anomaly-tracker, and decorative dashboard framing from the public surface.
- Simplified the dashboard so it now centers on account, linked `Game UID`, wallet, transaction history, and an admin entry point that only appears for admin sessions.
- Added a one-page admin panel for monitoring users, wallet state, `Game UID` verification, orders, and audit logs, with direct operational buttons for refresh, filtering, copy actions, user activation toggles, and dev-only mock settlement.
- Eliminated the `url.parse()` startup deprecation by lazy-loading OpenAPI generation and moving the active password path to `crypto.scrypt`, while keeping compatibility for legacy `bcrypt` hashes through fallback verification and rehash-on-login.
- Expanded backend coverage for admin monitoring and actions, then updated auth-related seed paths so the new password utility is used consistently across active flows.

<details>
<summary>Detail: T02 Compliance Draft and Timeline Sync</summary>

- Added a dedicated `T02` Phase 1 compliance draft note covering legal minimum, support boundary, operational assumptions, and the owner-dependent items that still block final compliance closure.
- Replaced placeholder content in `Terms`, `Privacy`, and `Refund` with concrete draft text covering service scope, data categories, refund review cases, evidence requirements, and responsibility limits that match the current backend flow.
- Reworked `Help` and `Support` so issue categories, investigation requirements, support exclusions, and escalation boundaries are explicit instead of implied by scaffold copy.
- Updated the public `launch-scope` config and info-page rendering so draft-state and support publication status now read like real Phase 1 rollout metadata rather than empty placeholders.
- Synced the timeline markdown and CSV so `27 Mar 2026` remains logged as product-lock or tooling or navigation work, while `28 Mar 2026` is recorded as owner-independent compliance closure without falsely marking macro `T02` as complete.

</details>

<details>
<summary>Detail: Portal Refocus to Top-Up</summary>

- Rewrote landing copy and board content so the homepage now explains the actual user flow: login and verify `Game UID`, choose diamond packs and payment, then track order status or reach help if something goes wrong.
- Removed dashboard mission, reward-track, anomaly-watch, and similar decorative boards so the account area now focuses on web account data, wallet balance, linked UID, and transaction history only.
- Simplified the shared navigation and footer direction to `Home / Update / Top Up / Help`, and cleaned supporting copy across landing, login, top-up, help, support, and legal pages so the portal reads like an official webstore instead of a pseudo game menu.
- Cleaned top-up content so live products, roadmap products, payment context, and order-status language now speak in clear store terms rather than in lore-heavy or board-heavy framing.

</details>

<details>
<summary>Detail: Admin Panel</summary>

- Added a dedicated `/admin` page with a single-view monitoring layout covering summary metrics, recent orders, recent users, and recent audit logs.
- Added backend admin routes for overview data, user active-state toggling, and admin-triggered mock settlement for development checkout flows.
- Added admin authorization middleware that checks both role and active status instead of trusting a client-side role flag.
- Added UI actions for refreshing the panel, filtering transactions by status, copying order IDs, opening payment links, copying user emails, and disabling or reactivating user accounts.
- Added a dashboard admin entry button that only appears when the authenticated session belongs to an admin account.

</details>

<details>
<summary>Detail: Auth and Startup Cleanup</summary>

- Refactored OpenAPI registration so Swagger generation is loaded lazily and no longer pulls deprecated URL parsing behavior into normal app startup.
- Added a shared password utility built on `crypto.scrypt`, then moved active auth, user-model, and seed flows onto that utility.
- Preserved login compatibility for legacy `bcrypt` password hashes by falling back to lazy verification and rewriting successful legacy logins back into the current `scrypt` format.
- Added API coverage for the new admin routes and for the admin-side mock settlement path, keeping the development-only guard explicit in tests.

</details>

### 2026-03-27

- Expanded the landing navbar information architecture with direct `Jalur` and `Anomali` anchors, then updated landing scroll-state logic so active nav highlighting now tracks the newer mid-page sections instead of collapsing them back into the older feature or update buckets.
- Collapsed the old `Fitur` and `Update` navbar split into one `Sorotan` lane so the top navigation matches the actual shared content zone, while hero and deep-link jumps can still target the inner `Update` block directly.
- Replaced visible landing hash URLs with clean alias paths for `Jalur`, `Anomali`, `Sorotan`, and `Update`, then rewired server routes, footer links, hero update CTA, landing runtime, and browser audits so section navigation now lands on `/jalur`, `/anomali`, `/sorotan`, and `/update` instead of `#...` fragments.
- Fixed the shared-navbar flash on non-landing pages by shipping the full final nav shape in the initial HTML and by stopping the shared nav script from tearing down and rebuilding identical links after load.
- Fixed cross-page navbar section jumps so `Jalur`, `Anomali`, and `Sorotan` now re-apply their landing hash scroll after render and after late layout stabilization instead of dropping users back at the hero.
- Hardened the local browser audit flow by replacing fragile `networkidle` waits with DOM-and-selector readiness checks, then added a dedicated landing section-nav audit for the newer hash-linked homepage lanes.
- Refined the shared navbar with calmer shell styling, cleaner active-state hierarchy, darker utility controls, body scroll locking for the mobile drawer, and consistent Home/auth active behavior across landing and non-landing pages.
- Locked the Phase 1 store taxonomy and original-universe baseline with official product names, bundle families, three named worlds, five named anomalies, one signature boss, and a tighter web asset system in the core concept doc.
- Expanded landing with an original-anomaly patrol band and boss warning card so the portal now carries named creature identity instead of only abstract portal atmosphere.
- Reworked the top-up page into a clearer product system with separated live, recurring, premium, utility, and bundle lanes plus named Portal Pass, Rift VIP, and Clean Run rollout details.
- Upgraded the dashboard into a stronger runner-profile surface with mission, reward-track, and anomaly-warning boards driven by wallet, UID, and transaction state.
- Added a landing signal-board layer that frames daily missions, reward-track progress, and official store rollout as compact game-native panels instead of generic mid-page info cards.
- Reworked the landing, store, and dashboard surfaces around the locked game concept: runner-world baseline, reward-chase language, live diamond-store lane, pass or no-ads roadmap cues, and a more game-native runner-profile presentation.
- Installed the local media-analysis stack with ImageMagick, ExifTool, FFprobe, and Tesseract, then added stable `doctor:media` and `audit:media` repo commands plus a dedicated tooling guide.
- Expanded the internal screenshot-reference doc with a sharper gameplay baseline covering the mountain-and-ravine run world, readable threat design, resource loop cues, compact HUD direction, and family-friendly product boundaries.
- Logged the current mountain-or-hill run-world baseline, the original-boss constraint, and the brainrot-flavored but non-derivative naming direction.
- Locked the third set of concept decisions covering attack style, endless-stage structure, boss timing, portal behavior, and temporary power-up plus active-skill support.
- Locked the second set of concept decisions covering coins, premium-diamond strategy, top-up scope, two-layer subscription direction, and no-ads monetization.
- Locked the first set of Anomaly Rush concept decisions, including the public game name, tagline direction, family-friendly tone, and non-gore content boundary.
- Added a decision-checklist section to the Anomaly Rush concept doc so unresolved product, anomaly, economy, asset, copy, and web-direction inputs are now explicit.

## [1.4.0-beta.8] - 2026-03-27

### 2026-03-27

- Smoothed landing and shared navbar motion with lighter scroll-state logic, calmer compact transitions, softer mobile menu reveal, and less abrupt floating social-rail behavior.
- Removed navbar and floating social-rail shadow layers so those surfaces now match the flatter border-first UI direction.
- Removed card-level shadow styling across landing, store, shared, and info-page surfaces so panels now rely on clean borders instead of stacked shadow depth.
- Added a core game-concept doc for Anomaly Rush covering gameplay identity, anomaly tone, reference boundaries, and web-direction guidance.
- Removed the shared footer shadow layers so the surface now renders flatter and avoids the glitchy stacked-shadow look.
- Added subtle per-brand accent treatment to social icons in the floating rail and shared footer while keeping the payment strip neutral.
- Simplified the shared footer into a cleaner game-portal layout with a tighter brand summary, compact social/payment strips, and less visual clutter.
- Added shared footer copyright text for Wonder World Host Ltd. and a global payment-support strip covering Visa, Mastercard, Apple Pay, Google Pay, and bank transfer.
- Added a fixed `npm run audit:browser` workflow so local Playwright checks can reuse one stable command instead of repeated ad-hoc `node -e` prompts.
- Fixed shared `Home` navbar links so they now resolve to `/` instead of `/#heroSection`, while the landing page still scrolls and highlights sections correctly.
- Fixed landing hero titles so they use the available column width and stay on one line whenever the viewport can actually hold them.
- Fixed info-page hero titles so desktop headings now use the full available row width instead of wrapping early and leaving inconsistent empty space across pages.
- Fixed joined-looking display text on portal and info pages by replacing the heavy heading treatment with a calmer display type scale, title-case headings, and tighter non-hero typography rules.
- Refined the help and legal page UI with calmer typography, cleaner card composition, lighter side panels, and a more consistent mobile/desktop layout.
- Added T02 parallel-track scaffolding with public launch-scope config, owner-decision notes, placeholder legal/help/support pages, and a shared footer so the public info surface is ready before business policy is final.
- Added Wave 6 scale-readiness work with readiness checks, optional OpenTelemetry tracing, Redis-backed rate-limit support, and a production PostgreSQL guard.
- Added Wave 5 database-discipline work with Umzug migrations, baseline schema adoption, and migration-first development bootstrap.
- Added Wave 4 observability wiring with request-ID correlation, backend Sentry integration, sensitive-data redaction, and support-safe error tracing.
- Synced the `26 Mar 2026` project timeline so planned compliance work is no longer confused with the hardening batch that actually happened in the repo.

<details>
<summary>Detail: T02 Parallel Track</summary>

- Added public placeholder pages for `Terms`, `Privacy`, `Refund`, `Help`, and `Support` so the portal structure is ready before owner-approved wording lands.
- Added a lightweight public launch-scope endpoint plus owner-pending launch-scope config for market, currency, payment method, game scope, and support placeholders.
- Added a short owner-decision pack document so business-side answers can be collected in a narrow format instead of blocking development with open-ended discussion.
- Unified the bottom footer across landing, login, top-up, dashboard, and the new info pages so help/privacy/legal links now use one shared footer structure instead of page-specific variants.
- Updated the landing footer and docs so the new help/privacy surface and T02 owner-dependent status are easier to see.

</details>

<details>
<summary>Detail: Scale Readiness</summary>

- Added an opt-in Redis-backed store for `express-rate-limit`, allowing the existing auth and API limiters to move off in-memory counters when deployment grows beyond one process.
- Added an opt-in OpenTelemetry baseline with OTLP HTTP exporter support, auto-instrumentation, trace sampling config, and service metadata wiring.
- Added a `/ready` endpoint that reports config safety, database connectivity, migration state, monitoring, tracing, and limiter mode so deployments can distinguish simple liveness from real readiness.
- Added a production fail-fast guard that now rejects non-PostgreSQL database targets, aligning runtime behavior with the intended production deployment path.
- Added API and config coverage for readiness checks and the new production-database guard, then synced README, security notes, execution-plan docs, and the project timeline with the Wave 6 batch.

</details>

<details>
<summary>Detail: Observability</summary>

- Added request-context middleware backed by `AsyncLocalStorage` so request-scoped logs can pick up a stable `requestId` without rewriting every controller.
- Added `X-Request-Id` propagation for incoming or generated request IDs and injected safe `requestId` values into JSON error payloads for support/debug use.
- Updated request logging and global error handling so request failures now carry method, path, status, and request correlation data.
- Added backend `Sentry` initialization, Express error capture, flush-on-shutdown behavior, and opt-in env configuration for DSN, environment, release, and sample rates.
- Added route-area tagging and `beforeSend` scrubbing so auth, top-up, webhook, and UID flows can be grouped in monitoring without leaking cookies, tokens, passwords, or user email/IP data.
- Added API and unit coverage for request-ID echoing, redaction helpers, and monitoring error-selection logic, then documented the new behavior in the Wave 4 execution plan, OpenAPI error schema, README, and security notes.

</details>

<details>
<summary>Detail: Database Discipline</summary>

- Added `umzug` with Sequelize-backed storage, a baseline schema migration, and migration scripts for `up`, `down`, `status`, baseline adoption, and timestamped migration creation.
- Switched development schema bootstrap, test bootstrap, and seed scripts away from `sequelize.sync()` so the main path now goes through explicit migrations.
- Added one-time baseline adoption for existing full local schemas without `SequelizeMeta`, keeping local machines from breaking when the migration system is introduced late.
- Updated CI, README, execution-plan docs, and timeline notes so migration discipline is now part of the expected repo workflow.

</details>

<details>
<summary>Detail: Timeline Sync</summary>

- Clarified that `T02 Compliance` remained `Pending` on `26 Mar 2026` even though the active repo work that day was a technical hardening batch.
- Added explicit `Manual Log` entries to the daily timeline CSV for auth hardening, navigation or dev-flow cleanup, and repo-maturity work completed on `26 Mar 2026`.
- Added a narrative sync note to the timeline markdown so readers can distinguish between the planned block and the work that actually landed in the repository.

</details>

### 2026-03-26

- Hardened browser auth/session flow and cleaned up login UX/security feedback.
- Added local custom-domain helper docs and development defaults for smoother localhost variants.
- Smoothed multi-page navigation and fixed the landing navbar active-state bug.
- Standardized the repo workflow for split commits, push hygiene, and changelog detail toggles.
- Added Wave 1 repo guardrails with ESLint, Prettier, lint-staged, and Husky pre-commit checks.
- Added Wave 2 CI baseline with GitLab pipeline jobs and Lighthouse CI audit config.
- Hardened Wave 3 auth sessions with HttpOnly refresh cookies and server-side logout.
- Switched GitLab CI to opt-in mode so pushes do not stay `pending/stuck` on instances without a runner.

<details>
<summary>Detail: Auth, Session, and Login</summary>

- Added a shared browser `auth-session` layer with refresh-token persistence, legacy session migration, auto-refresh support, and remember-me storage behavior.
- Added a dedicated `/api/v1/auth/refresh` route plus backend coverage for valid and invalid refresh-token flows.
- Reworked login, dashboard, top-up, portal nav, and Game UID requests so browser auth state now comes from one session source instead of page-specific `localStorage` token handling.
- Added password visibility controls and a remember-me checkbox on the login page.
- Standardized auth and token-guard API failures around stable error codes so the frontend no longer depends on raw backend strings.
- Replaced the exposed `Invalid credentials` banner with a safer localized login error state and stopped returning stack traces in JSON error responses.
- Removed the repeated local re-login problem caused by expiring access tokens that were not being refreshed on the browser side.
- Moved refresh-token storage out of browser storage into an `HttpOnly` cookie with `SameSite`, `Secure`, and scoped auth-path options.
- Reworked `/api/v1/auth/refresh` to rotate the server-managed refresh cookie while returning only the access token and session state in JSON.
- Added `/api/v1/auth/logout` so refresh cookies can be cleared server-side instead of relying on client-side storage cleanup only.
- Updated frontend session persistence to keep only `accessToken` plus user profile in storage and rely on the cookie for refresh.
- Added API coverage for cookie-based refresh and logout behavior plus env examples for the new auth cookie settings.

</details>

<details>
<summary>Detail: Local Development and Custom Domain Support</summary>

- Added a reusable local-domain helper script and Nginx template for mapping a custom hostname to the app without exposing port `3000`.
- Expanded local development docs and env examples to explain custom local-domain setup, reverse-proxy usage, and dual-origin local CORS defaults for both `localhost` and `127.0.0.1`.
- Updated development HTML injection so the livereload client now follows the request hostname.
- Widened mock/local host detection to include `.localhost` and `.test`.
- Reset the local SQLite development database to a clean empty state on `2026-03-26` so new manual registration can start from zero test accounts.
- Eliminated local login failures when the app was opened from `http://127.0.0.1:3000` while CORS was only allowlisting `http://localhost:3000`.

</details>

<details>
<summary>Detail: Navigation and Motion</summary>

- Added lightweight cross-page motion enhancements in the shared frontend layer, including native view-transition support, internal-route prefetching, and pending-link feedback.
- Tightened the shared page-entry motion so route changes feel cleaner across landing, login, dashboard, and top-up.
- Corrected the landing navbar active state so `Update` no longer highlights `Fitur` after cross-page hash navigation.
- Corrected the landing navbar intent state so cross-page jumps from login/top-up to `/#featureSection` or `/#updateSection` no longer flash `Home` as the active item first.
- Added a delayed top progress bar for slower route changes, keeping fast navigations clean while still giving feedback when a page transition takes longer.
- Reduced duplicate route-entry animation on browsers that already support view transitions, keeping the motion lighter and less jumpy on mobile and desktop.
- Added font `preconnect` hints on the main portal pages so first paint is more stable during route changes.
- Added browser smoke coverage for the landing feature/update active-state regression and stabilized retry handling for parallel SQLite-backed test user creation.

</details>

<details>
<summary>Detail: Delivery Workflow</summary>

- Documented explicit commit, push, and changelog rules in `CONTRIBUTING.md` so future batches follow the same split-commit and clean-push workflow.
- Updated the root workflow summary in `README.md` to require reviewing `git status` plus `git log --oneline origin/develop..HEAD` before pushing.
- Standardized non-trivial commit messages to include a short body so Git Rakhasa can render expandable `...` details directly in the commit list.
- Standardized the preferred changelog format for active work: short `Unreleased` bullets at the top and `<details>` toggles for grouped task breakdowns.
- Added repo-wide lint and formatting guardrails with executable npm scripts plus a Husky `pre-commit` hook backed by `lint-staged`.

</details>

<details>
<summary>Detail: CI and Performance Baseline</summary>

- Added `.gitlab-ci.yml` with split jobs for lint/format, backend tests, browser smoke tests, and Lighthouse audits.
- Added `@lhci/cli`, `.lighthouserc.cjs`, and a reusable startup helper so Lighthouse CI can audit `/`, `/login`, and `/topup`.
- Added baseline performance, accessibility, best-practices, and SEO thresholds plus a shared resource budget file.
- Updated `README.md` with the new local verification commands for lint, format, and Lighthouse checks.
- Added workflow gating so GitLab pipelines only start when `RUN_GITLAB_CI=1`, keeping no-runner setups clean.

</details>

## [1.4.0-beta.7] - 2026-03-25

### Added

- A dedicated `docs/README.md` index, `logs/README.md`, and root `SECURITY.md` so GitLab readers can navigate documentation, runtime logs, and the current security posture more cleanly.
- A VS Code MCP baseline with Playwright plus local helper scripts for environment checks, API reference, git inspection, database reset, log tailing, Chrome DevTools, and ESLint-assisted review.
- A local development runner that starts backend restart and browser live reload together, with verified client injection for the public pages.
- Extra browser smoke coverage for the shared portal navbar so landing, login, top-up, and dashboard keep the same critical links after auth state changes.

### Changed

- Reworked the root `README.md` to present a clearer GitLab-facing snapshot, a cleaner quick-start path, and the current documentation map.
- Synced the public portal navbar across landing, login, top-up, and dashboard so the menu structure no longer diverges by page.
- Tightened desktop-midwidth navbar spacing and normalized the Indonesian primary nav copy so the shared topbar reads more consistently.
- Updated the development workflow so `npm run dev` now represents the intended local experience instead of only running `nodemon`.

### Fixed

- Eliminated the broken portal-nav script path that could leave portal pages blank when the shared navbar script failed at runtime.
- Normalized browser language detection to `languageOnly`, preventing requests such as `en-US` from falling through to missing locale files.
- Added safe SQLite development schema bootstrap so auth and related flows no longer fail just because a local database starts empty.
- Reduced local Git and restart noise by treating runtime logs and generated test artifacts as ignored development output.

## [1.4.0-beta.6] - 2026-03-25

### Added

- Extra API coverage for `users/check` and `users/wallet`, including token guard assertions, so the full local endpoint set is now covered by the backend test suite.
- A T01 checkpoint validation note that records manual public-page testing, manual Postman API testing, and automated verification outcomes in the project docs and timeline CSV.

### Changed

- Synced the T01 checkpoint document with the latest manual test evidence, including normal success flow, negative cases, and the `needs_manual_review` scenario.
- Logged a dedicated `25 Mar 2026` validation entry in the timeline CSV so the review artifact and the execution evidence stay aligned.

### Fixed

- Registration no longer risks a rollback-after-commit crash path when token generation fails, making the auth flow safer during local configuration issues.

## [1.4.0-beta.5] - 2026-03-25

### Added

- Clean multipage URL routing for the public portal with direct Express page handlers for `/`, `/login`, `/topup`, `/dashboard`, and `/mock-checkout`.
- A dedicated game-backend grant stub service so payment settlement can track grant acknowledgments and surface a `needs_manual_review` fallback path before a final success state.
- Browser smoke coverage for legacy `.html` page redirects and the landing hamburger menu in mobile mode.

### Changed

- Updated internal navigation, auth redirects, CTA links, and Airwallex return paths so the portal no longer exposes `.html` in normal user-facing URLs.
- Expanded top-up settlement metadata to keep clearer payment and grant state details inside transaction records.
- Closed T01 scope/blueprint documentation and synchronized the OpenAPI transaction schema and API versioning with the latest grant/payment metadata.

### Refactored

- Split the top-up settlement flow into smaller helpers for payment-state updates, grant-state transitions, audit logging, and terminal failure handling so the lifecycle is easier to read and maintain.

### Fixed

- Legacy page URLs such as `/login.html`, `/topup.html`, and `/dashboard.html` now redirect cleanly to their canonical routes instead of remaining as separate entry points.
- Webhook status handling now preserves `cancelled` as its own outcome instead of collapsing it into `expired`.
- Mobile landing navbar no longer closes immediately when the hamburger icon is tapped in responsive/devtools mobile mode.

## [1.4.0-beta.4] - 2026-03-15

### Added

- Browser smoke-test foundation with Playwright, local Chromium setup, reusable `test:e2e` scripts, and baseline coverage for landing, login, top-up, and dashboard auth-gate flows.
- Database-driver readiness for production deployment through PostgreSQL and MySQL support alongside the existing SQLite local-development flow.
- Master planning note for web hardening, stability, smoothness, and near-term implementation priorities.

### Changed

- Strengthened runtime configuration so production now validates JWT secrets, supports explicit CORS allowlists, and can read database connectivity from `DATABASE_URL` or `DB_*` environment variables.
- Extended Sequelize database bootstrap to handle `sqlite`, `postgres`, and `mysql` dialects without breaking the current local workflow.
- Updated landing and portal branding polish by removing the old `Official Portal` sublabel, refreshing the temporary local logo, and syncing the visible beta build label to `1.4.0-beta.4`.
- Refined public-page event binding so login and dashboard controls no longer rely on inline `onclick` handlers, making later CSP tightening safer.
- Expanded project documentation for production setup, database recommendations, and current hardening progress.

### Security

- Enabled a production CSP baseline, environment-driven CORS restrictions, route-specific auth rate limiting, and production fail-fast checks for weak JWT secrets.
- Added response compression and preserved verification coverage through both API tests and Playwright smoke checks.

## [1.4.0-beta.3] - 2026-03-15

### Added

- Game-first landing references and internal product docs, including screenshot-based visual analysis, portal benchmark notes, and solo-dev top-up planning updates for the next implementation steps.
- Google Sheets timeline sync support with Apps Script webhook configuration, CSV push tooling, and timeline reference cleanup for the web-development schedule.
- Shared motion layer for public pages using a local Lenis vendor bundle and `app-motion.js`, so landing, login, top-up, and dashboard can use the same smooth-scroll foundation without adding another CDN dependency.

### Changed

- Rebuilt the landing experience to be more player-facing and closer to the in-game visual language: cleaner hero composition, stronger section hierarchy, compact sticky navigation, official social-channel placement, and improved responsive behavior across desktop and mobile.
- Refined landing copy, data structure, and renderer rules so section labels, hero support panels, update summaries, CTA blocks, and footer content all come from the same maintainable source of truth.
- Continued aligning top-up and dashboard surfaces with the UID-verified flow and the game-inspired panel system so the portal reads as one connected player experience.

### Fixed

- Smoothed section transitions, anchor scrolling, and reduced-motion behavior for the landing page after adding sticky/floating navigation and motion polish.
- Resolved hero-control overlap issues with the next section and toned down the double-outline / double-shadow feeling on navigation, CTA, and landing surface elements.

## [1.4.0-beta.2] - 2026-03-15

### Added

- Game UID foundation for Phase 1: user-level `game_uid` fields, verified UID flow, protected UID endpoints, stub challenge contract, and SQLite migration script for existing local data.
- Minimal player-facing UID UI on dashboard and top-up pages so users can link, verify, and understand why top-up stays locked until verification succeeds.
- Live Swagger / OpenAPI docs at `/api-docs` and raw spec at `/api-docs.json` for auth, UID, wallet, transaction, product, and top-up endpoints.
- Internal delivery docs for the T01 scope freeze/auth decision and the game-backend stub contract to guide later integration work.

### Changed

- Locked top-up order creation to `game_uid_verified=true` and stored `game_uid` directly on new transactions so the target account is explicit from order creation onward.
- Expanded transaction serialization and status handling groundwork to support the later payment-to-grant pipeline without breaking legacy transaction reads.
- Refreshed landing navigation and footer treatment with a tighter topbar, stronger bottom bar layout, and official social-channel shortcuts on the left side.
- Updated project scripts and dependency graph to include the UID migration entry point plus Swagger/OpenAPI tooling.

### Fixed

- Preserved compatibility for legacy transactions that do not yet have `game_uid` so dashboard/history rendering does not crash during the transition.
- Kept auth, pending order, webhook settlement, duplicate webhook handling, and development simulator behavior covered by updated API tests after the UID gate was introduced.

## [1.4.0-beta.1] - 2026-03-14

### Added

- Shared portal topbar stylesheet and navigation behavior for landing, login, top-up, and dashboard pages, including mobile menu state handling and auth-link sync.
- Beta-ready landing hero docking controls that stay attached to the hero stage instead of breaking into the next section during scroll.

### Changed

- Unified the topbar structure across main portal pages so branding, primary navigation, language switcher, and responsive behavior stay consistent.
- Reworked the landing hero layout for more stable slide transitions, cleaner control positioning, and better tablet/mobile spacing for CTA buttons, platform badges, and live-brief content.
- Split shared navigation styling out of the landing stylesheet to reduce cross-page layout conflicts and make future UI iteration safer.

## [1.3.0] - 2026-03-14

### Added

- Airwallex-ready global web top-up flow with provider session creation, checkout URL handling, and mock checkout fallback for development.
- Real user transaction history endpoint and automated API tests for auth, pending orders, webhook settlement, idempotency, and development simulation.
- Product and reference documentation for the mobile-game companion portal direction, landing data source, and Airwallex deployment setup.

### Changed

- Locked top-up flow to the signed-in account and aligned frontend pages with real wallet, transaction, and order data from the backend.
- Reworked the landing page into a data-driven portal structure with hero slide rotation, update board, cleaner CTA flow, and normalized store badge handling.
- Switched top-up payment options to global browser-friendly methods: card, Apple Pay, Google Pay, and bank transfer.
- Synced environment examples and deployment docs to the current Airwallex configuration model.

### Security

- Enforced webhook signature verification with raw request body capture and moved settlement execution to a server-side service used by both webhook and development simulator.
- Prevented duplicate grants by keeping settlement idempotent and disabling development simulation when live Airwallex mode is active.

## [1.2.0] - 2026-03-13

### Refactored

- **Clean Code Architecture**: Modularized codebase with dedicated `config/`, `middleware/`, and `controllers/`.
- **Logging System**: Replaced `console.log` with structured **Winston** logger (`logs/combined.log`, `logs/error.log`).
- **Configuration**: Centralized environment variables in `src/config/env.js`.
- **Error Handling**: Implemented global error handling middleware for consistent API responses.
- **Auth Middleware**: Moved JWT verification logic to reusable `middleware/auth.js`.

### Added

- **Tooling**: Integrated **Husky** and **Commitlint** to enforce Conventional Commits.
- **Security**: Enhanced input validation and error masking in production.

## [1.1.0] - 2026-03-13

### Added

- **Repository Structure**: Implemented professional branching strategy (main, develop).
- **Documentation**: Added comprehensive `README.md` and `CONTRIBUTING.md`.
- **Standards**: Adopted Conventional Commits and Gitflow workflow.

## [1.0.1] - 2026-03-13 11:35 WIB

### Changed

- UI updates on Landing and Dashboard pages.
- Localization improvements (English and Indonesian).
- Logic updates for landing page interactions.

## [1.0.0] - 2026-03-13

### Added

- Initial project setup with Express, Sequelize, and SQLite.
- Basic API structure.

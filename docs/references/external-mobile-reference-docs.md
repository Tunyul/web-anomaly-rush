# External Mobile Reference Docs

Dokumen ini menjadi titik referensi tunggal untuk kumpulan dokumen Godot/mobile yang dianggap relevan sebagai referensi lintas proyek bagi Web Anomaly Rush.

## Core Project Alignment

- README
- DOCUMENTATION
- WEB_AGENT_HANDOFF_ID
- WEB_TOPUP_BLUEPRINT_ID
- TOPUP_PRODUCT_LIST

## Web Product And UX

- FRONTEND_SPEC
- WEB_DESIGN_SPEC_FULL
- WEB_VISUAL_STYLE_GUIDE
- BASELINE_TUNING_V1
- ONBOARDING_FIRST_20_SECONDS_V1
- QA_CORE_REGRESSION_CHECKLIST_V1
- BUG_PRIORITY_MATRIX_V1
- COMMIT_TO_GOOGLE_SHEETS

## Game Design And Feature System

- GAME_CONCEPT_AND_PLAYER_IMPLEMENTATION
- GAME_DESCRIPTION
- GAME_LEVELS_CONCEPT
- GAME_SKILLS_AND_FEATURES
- MAIN_MENU_FEATURES
- MISSIONS_PANEL_STRUCTURE
- PLAYER_IMPLEMENTATION
- PLAYER_POWER_SYSTEM
- PLAYER_XP_AND_REWARD_SYSTEM
- XP_MISSIONS_REWARD_STEPS
- SHOP_SHOP_DESIGN

## Usage Note

- Gunakan dokumen-dokumen ini saat butuh konteks fitur game mobile, struktur progression, top-up catalog, handoff agent, atau baseline UX yang bisa memengaruhi keputusan implementasi web.
- File sumber tetap berada di workspace Godot/mobile terpisah dan daftar ini dipakai agar repo web tidak perlu menampilkan path eksternal secara berulang.

## External Website References (Section 3 Focus)

Referensi visual dan UX dari website kompetitor/sejenis untuk Section 3 (News/Community):

### Eggy Party (NetEase)

- **Homepage**: [eggsparty-home.png](/home/tayo/projects/web-anomaly-rush/eggsparty-home.png) - Layout hero, navigasi, dan struktur section utama
- **Top-up Page**: [eggsparty-topup.png](/home/tayo/projects/web-anomaly-rush/eggsparty-topup.png) - Presentasi produk, grid layout, card design
- **News Section**: [eggsparty-news.png](/home/tayo/projects/web-anomaly-rush/eggsparty-news.png) - Layout berita, thumbnail, kategori, dan pagination
- **Community Hub**: [eggsparty-community.png](/home/tayo/projects/web-anomaly-rush/eggsparty-community.png) - Integrasi sosial, feed layout, engagement elements
- **Download Page**: [eggsparty-download.png](/home/tayo/projects/web-anomaly-rush/eggsparty-download.png) - CTA placement, platform badges, QR code integration

**Key UI Patterns Observed:**

1. **News Grid**: Card-based dengan thumbnail besar, title overlay, date badge, category tag
2. **Carousel Integration**: Horizontal scroll untuk featured news dengan snap points
3. **Tab Navigation**: Kategori berita (All, Events, Updates, Community) dengan pill-shaped tabs
4. **MC Announcer Integration**: Character mascot sebagai "news anchor" di sidebar atau header section
5. **Visual Hierarchy**: Featured news mendapat size 2x, regular news dalam grid 3-column (desktop) / 1-column (mobile)
6. **Color Coding**: Setiap kategori punya accent color (Event=orange, Update=blue, Community=green)
7. **Hover Effects**: Card lift + shadow, image zoom subtle, title underline animation
8. **Load More**: Infinite scroll atau "Load More" button dengan skeleton loading state

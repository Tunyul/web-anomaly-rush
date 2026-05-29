# QWEN.md - Web Anomaly Rush Project Context

## Project Overview

**Web Anomaly Rush** is a secure game profile and web top-up platform for the "Anomaly Rush" mobile game. It handles UID-verified checkout, payment processing via Airwallex, and provides a player-facing portal experience for top-ups, orders, and dashboard management.

**Repository:** `https://git.rakhasa.com/android-mini-game/web-anomaly-rush`
**Current Branch:** `develop`
**Version:** `1.7.0-beta.1`
**Total Commits:** 250

---

## Tech Stack

| Layer         | Technology                                                               |
| ------------- | ------------------------------------------------------------------------ |
| Backend       | Node.js 22+, Express.js, SQLite (local) / PostgreSQL (prod)              |
| Frontend      | Vue 3, Vite 8, Tailwind CSS 4, Sass, GSAP animations                     |
| Database      | SQLite (local), PostgreSQL (production target), Redis (optional caching) |
| Payments      | Airwallex sandbox → production ready                                     |
| Security      | Helmet, bcrypt/scrypt, JWT, express-validator, rate limiting             |
| Testing       | Node test runner, Playwright (E2E), Lighthouse CI                        |
| Observability | Winston, Morgan, Sentry, OpenTelemetry                                   |
| i18n          | i18next (English/Indonesian)                                             |

---

## Architecture

### Source Structure (`src/`)

```
src/
├── app.js              - Express app setup
├── server.js           - Server entry point
├── controllers/        - Route handlers (auth, topup, user)
├── routes/             - Express routers
├── services/           - Business logic (airwallex, gameBackend, uid, settlement)
├── middleware/          - Auth, validation, logging
├── models/             - Sequelize models
└── db/migrations/      - Umzug migrations
```

### Frontend Structure (`frontend/`)

```
frontend/
├── main.js             - Vue entry point (progressive enhancement)
├── components/         - Vue components (PortalCommandDeck, PortalPageShell, etc.)
├── data/               - Page shell configurations
├── styles/             - Tailwind + Sass sources
└── animations/         - GSAP hero animations
```

### Static Pages (`public/`)

- `topup.html` - Top-up portal (main page, actively developed)
- `dashboard.html` - User dashboard with missions/stats
- `orders.html` - Order history
- `login.html` - Authentication page
- `help.html`, `privacy.html`, `terms.html`, `refund.html`, `support.html` - Info pages
- `update.html` - Blog/updates page

---

## Commit Conventions

### Types (by frequency)

1. `feat:` - Features (59 commits)
2. `fix:` - Bug fixes (32 commits)
3. `chore:` - Maintenance (31 commits, includes 10 release commits)
4. `docs:` - Documentation (19 commits)
5. `refactor:` - Code restructuring (9 commits)
6. `style:` - Formatting/styling (5 commits)

### Scoped Types Used

- `feat(dashboard)`, `feat(ui)`, `feat(portal)`, `feat(topup)`, `feat(login)`, `feat(landing)`, `refactor(dashboard)`, `chore(release)`

### Indonesian Language Commits

Some commits use Indonesian (user's native language):

- `perbaiki` = fix/repair
- `tambah` = add
- `hapus` = remove/delete
- `pasang` = install/setup
- `bersihkan` = clean up

---

## Development Workflow

### Commands

```bash
npm run dev           # Start Express + LiveReload + Vite (3 watchers)
npm run build:ui      # Build Vue/Tailwind/Sass bundle
npm test              # Run backend tests
npm run test:e2e:dev  # Run Playwright E2E tests
npm run lint          # ESLint checks
npm run format:check  # Prettier formatting check
npm run migrate:up    # Apply database migrations
```

### Git Strategy

- **Main branch:** `develop` for integration
- **Remote:** `origin` → `https://git.rakhasa.com/android-mini-game/web-anomaly-rush`
- **CI/CD:** GitLab CI (opt-in mode, requires `RUN_GITLAB_CI=1`)
- **Hooks:** Husky for commit linting with Conventional Commits

### Pre-Push Checklist

1. `npm test` - Backend tests
2. `npm run lint` - ESLint
3. `npm run format:check` - Prettier
4. Review `git status` and `git log --oneline origin/develop..HEAD`

---

## Current State & Known Issues

### Linting (2 errors, 23 warnings)

- Unused variables (warnings): `fs`, `formatHostForUrl`, `uidValue`, `occurredAt`, etc.
- These are mostly intentional unused vars for future use or debugging

### Formatting (19 files with issues)

Files needing prettier fix: `topup.css`, `dashboard.html`, `topup-ui.js`, `topup.js`, `login.html`, `orders.html`, `topup.html`, and Vue components.

### Build Status

- ✅ UI build passes (`npm run build:ui`)
- ✅ No runtime errors
- ⚠️ 25 lint warnings (non-blocking)

### Integration Status

- **Game Backend:** Stubbed, not yet connected to real game backend
- **Payments:** Airwallex sandbox ready, production credentials pending
- **Database:** SQLite local, PostgreSQL production target with migration readiness
- **Real-time Features:** Rate limiting via Redis (optional)

---

## Visual Theme ("Arcade Theme")

**Colors:**

- CTA: `#FFCC00` (yellow)
- Header: `#00AEEF` (blue)
- Dark Panel: `#1F2937` (dark gray)
- Accent: `#FF5722` (orange-red)

**Typography:**

- Headings: Fredoka
- Body: Nunito

**Style:** Rounded corners (capsules), chunky buttons, playful panels

---

## Environment Setup

### Local Development

```bash
git clone https://git.rakhasa.com/android-mini-game/web-anomaly-rush.git
cd web-anomaly-rush
npm install
cp .env.example .env
# Optional: sudo ./scripts/setup-local-domain.sh anomaly-rush.com
```

### URLs (Local)

- App: `http://localhost:3000`
- Ready endpoint: `http://127.0.0.1:3000/ready`
- Swagger UI: `http://127.0.0.1:3000/api-docs`
- Vite dev server: `http://localhost:5173`

---

## Key Files for Reference

| File                     | Purpose                                       |
| ------------------------ | --------------------------------------------- |
| `QWEN.md`                | This file - project context                   |
| `opencode.json`          | AI tool configuration (Khrisna Santoso model) |
| `vite.config.mjs`        | Vite build configuration                      |
| `eslint.config.js`       | ESLint rules (ES2022, CJS)                    |
| `VISUAL_IMPROVEMENTS.md` | UI/UX improvement guidelines                  |
| `docs/README.md`         | Documentation index                           |
| `DEPLOYMENT.md`          | Deployment notes                              |
| `SECURITY.md`            | Security policy                               |

---

## How to Work with This Project

1. **For frontend changes:** Edit `public/*.html`, `public/css/features/*.css`, `public/js/features/*.js`
2. **For Vue components:** Edit `frontend/components/*.vue` and rebuild with `npm run build:ui`
3. **For backend changes:** Edit `src/` files (controllers, services, routes)
4. **For database changes:** Create migrations in `src/db/migrations/`
5. **Always verify:** Run `npm test`, `npm run lint`, and `npm run build:ui` after changes

---

_Generated based on project analysis - May 28, 2026_

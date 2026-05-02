---
trigger: always_on
---

# Project Rules & Standards

## 1. Core Mission

- Build and maintain the **direct top-up portal** for Anomaly Rush.
- Ensure the top-up flow is secure, idempotent, and consistent from UI to settlement.
- Focus on minimal, measurable changes compatible with the existing architecture.

## 2. Working Mode

- **Terminal Reuse**: Do not open new terminals for short tasks. Use `target_terminal` with an `idle: true` ID.
- **Limit Terminals**: Max 2-3 terminals (1 long-running `npm run dev`, 1-2 for tests/lint).
- **Sequential Commands**: Execute terminal commands ONE AT A TIME. NEVER run multiple commands simultaneously or chained together.
- **No Secrets**: Never write or display API keys, tokens, or signature secrets.
- **Dependencies First**: Run `npm install` if a command fails due to missing modules.

## 3. Top-up Flow & Product Source (Immutable)

- **Products**: Must use IDs from `ShopCatalog.gd` / `TOPUP_PRODUCT_LIST.md`.
  - Allowed IDs: `gems_small`, `gems_standard`, `gems_big`, `gems_mega`, `starter_bundle`, `progress_bundle`, `cosmetic_bundle`.
- **Flow**:
  1. User selects active product.
  2. User must be logged in + UID verified.
  3. `POST /api/v1/topup/create-order` creates a pending order + payment session.
  4. User redirects to provider URL.
  5. Provider webhook hits `POST /api/v1/topup/webhook`.
  6. Settlement service processes status, grants wallet/game, and logs audit.
  7. Duplicate webhooks must result in `already_processed` (no double-credit).
- **Frontend Constraint**: Frontend must not calculate balance additions independently; all grants must be validated by ledger/webhook.

## 4. UI/UX Baseline (Locked)

- **Theme**: Playful, colorful, high-contrast, cartoonish premium (arcade game + e-commerce). No SaaS or rigid fintech templates.
- **Shapes**: Rounded corners (capsules).
- **Design Style**: Flat design preferred. Avoid heavy box-shadows or text-shadows unless explicitly requested for specific interactive elements.
- **Panels**:
  - _Dark Panel_: `#1F2937` with solid yellow/gold border for products.
  - _Jelly Panel_: Bright green gradient with thick orange/yellow border for info/modals.
  - _Hero Shell_: Blue gradient (#00AEEF to #008CBA) with gold border (#FFCC00), rounded bottom only.
- **Colors**:
  - Primary CTA: `#FFCC00` (yellow)
  - Background/Header: `#00AEEF` (blue)
  - Accent: `#FF5722` (orange)
  - Dark Elements: `#1F2937`
  - Text: White (#FFFFFF).
- **Typography**:
  - **Fredoka** for headings (variable weight 300-700).
  - **Nunito** for body (variable weight 200-1000).
  - Scale: Titles `clamp(2.5rem, 6vw, 4.2rem)`, Body `clamp(0.98rem, 1.05vw, 1.05rem)`.
- **Assets**: Use exclusively from `public/assets`. No placeholders if real assets exist.

## 5. Security & Reliability

- **Webhook Verification**: Mandatory HMAC-SHA256 with timing-safe comparison before settlement.
- **ACID Transactions**: Critical state operations (settlement, grant, wallet update) must be in DB transactions.
- **Idempotency**: Multi-layer check (early exit → unique constraint → transaction rollback).
- **Row Locking**: Use `SELECT ... FOR SHARE` during checkout to prevent concurrent UID modifications.
- **Logging**: Never log sensitive user data or provider credentials.

## 6. Architecture Patterns

- **Backend**: Layered (Routes → Controllers → Services → Models).
- **Middleware**: Ordered stack (security → parsing → i18n → logging → rate limiting → routes).
- **Settlement**: Saga pattern with compensation (manual review on failure).
- **Audit**: Outbox pattern (AuditLog entries within same transaction as state changes).
- **Frontend**: Progressive enhancement (HTML works without JS, enhanced by Vue/GSAP).

## 7. Standard Commands

- `npm run dev`: Development server (nodemon + LiveReload).
- `npm run build:ui`: Vite build for Vue components.
- `npm run lint`: ESLint check.
- `npm run test:api:supertest`: API tests.
- `npm run test:e2e`: Playwright E2E tests.
- `npm run migrate:up`: Database migrations.

## 8. Validation Pipeline

After any change:

1. `npm install` (if dependencies changed).
2. `npm run build:ui`.
3. `npm run lint`.
4. Run relevant focused tests.
5. If touching UI/portal, run related smoke E2E.
6. Verify `npm run dev` starts without errors.

## 9. Definition of Done

- Task meets requirements without side effects on main flows.
- Build passes (`npm run build:ui`).
- Lint passes (`npm run lint`).
- Relevant tests pass.
- No security violations or secret leaks.
- Dev server runs successfully.

## 10. Known Limitations

- **Hero Carousel**: Infrastructure exists but is not rendered (dormant).
- **Character Animation**: `initMcAnimation()` defined but not actively used in current hero.
- **Legacy vs Modern**: Mix of static HTML and Vue enhancement—prefer enhancing over rewriting.
- **Mock Mode**: Dev uses mock payment URLs; ensure `NODE_ENV !== 'production'` for simulation.

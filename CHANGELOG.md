# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]
### Added
- A dedicated `docs/README.md` index and a `logs/README.md` note so GitLab readers can navigate project documentation and runtime log behavior more quickly.
- A root `SECURITY.md` policy so the repo communicates the current security posture, reporting expectations, and beta limitations.
- A workspace VS Code MCP baseline with Playwright plus a setup note so browser-oriented AI assistance can be enabled without guessing the config.
- The Playwright MCP package is now installed locally and the workspace config uses the pinned local executable instead of resolving `latest` on demand.
- Five MCP helper scripts for daily development:
  - `mcp-env-check.js` for environment variable validation with security masking.
  - `mcp-git-info.js` for quick repository status, branches, commits, and tags inspection.
  - `mcp-api-list.js` for endpoint reference across all route categories.
  - `mcp-db-reset.js` for development-only fresh database initialization (blocked in production).
  - `mcp-logs-tail.js` for real-time log streaming during webhook and error troubleshooting.
- A `.vscode/copilot-instructions.md` guide so Copilot can assist with MCP helper invocation and provide context-aware development assistance.
- A `MCP_SETUP.md` verification document listing all installed MCPs, test results, and timeline integration points for T02 onwards.

### Changed
- Reworked the root `README.md` to present a clearer GitLab-facing project snapshot, working/not-final status, quick-start path, and documentation map.
- Replaced local absolute filesystem links in active project docs with repository-friendly relative links so references render cleanly in GitLab.
- Updated `package.json` with five new `npm run mcp:*` scripts to expose helper utilities for environment validation, repository inspection, API reference, database management, and log monitoring.

### Fixed
- Runtime log files are now treated as generated local artifacts instead of repository content, reducing Git noise and keeping the repo view cleaner.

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

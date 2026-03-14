# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

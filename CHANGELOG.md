# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

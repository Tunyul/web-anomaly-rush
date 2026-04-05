# Web Anomaly Rush

![Status](https://img.shields.io/badge/status-active-success.svg)
![Release](https://img.shields.io/badge/release-1.6.0--beta.3-blue.svg)
![Branch](https://img.shields.io/badge/branch-develop-informational.svg)
![License](https://img.shields.io/badge/license-ISC-blue.svg)

Web Anomaly Rush is a secure game profile and web top-up platform focused on UID-verified checkout, safer payment handling, and a clear player-facing portal experience.

## Current Snapshot

| Item                          | Status                                                                                     |
| ----------------------------- | ------------------------------------------------------------------------------------------ |
| Branch shown in GitLab        | `develop`                                                                                  |
| Current release marker        | `1.6.0-beta.3`                                                                             |
| Local automated API suite     | `23/23` passing                                                                            |
| Manual validation completed   | public pages, auth flow, UID linking, create-order, history, negative cases, manual review |
| Real game backend integration | Not connected yet, still stubbed                                                           |
| Real live payment readiness   | Not final yet, still sandbox / mock oriented                                               |

## What Is Working Now

- Secure auth foundation with `scrypt` password hashing, JWT, validation, and audit log basics
- UID linking plus challenge-based verification
- Verified-UID guard before order creation
- Top-up order creation and transaction history
- Settlement flow with `success`, `cancelled`, and `needs_manual_review`
- OpenAPI / Swagger docs for the local API
- Browser smoke tests and backend API coverage
- Request-ID correlation and backend Sentry observability foundation
- Umzug-based database migrations with baseline schema and rollback scripts
- Readiness endpoint plus production fail-fast guard for PostgreSQL deployments
- Opt-in OpenTelemetry tracing and Redis-backed rate-limit store for scale readiness
- Public launch-scope config endpoint plus scaffold pages for legal, help, refund, and support

## What Is Not Final Yet

- Game backend real integration for UID verification, player summary, and grant acknowledgment
- Airwallex live credential and production callback readiness
- Production-grade auth/session hardening pass
- Final public legal/support surface for launch
- Production gating for `/api-docs`

## Tech Stack

- Backend: Node.js, Express.js
- Database: SQLite locally, PostgreSQL production target, MySQL kept only for non-production compatibility
- Payments: Airwallex-ready sandbox flow
- Security: Helmet, bcrypt, jsonwebtoken, express-validator, rate limiting
- Logging and monitoring: Winston, Morgan, Sentry, OpenTelemetry-ready
- Frontend enhancement: Vue 3, Vite, Tailwind CSS 4, Sass
- Tests: Node test runner and Playwright
- Internationalization: i18next

## Quick Start

### Prerequisites

- Node.js `20.19+` or `22.12+` recommended
- npm `9+` recommended

### Installation

```bash
git clone https://git.rakhasa.com/android-mini-game/web-anomaly-rush.git
cd web-anomaly-rush
npm install
cp .env.example .env
```

`npm install` now syncs browser vendor assets from `node_modules` into `public/vendor` automatically.

### Run Locally

```bash
npm run dev
```

Open:

- App: `http://localhost:3000`
- Ready: `http://127.0.0.1:3000/ready`
- Swagger UI: `http://127.0.0.1:3000/api-docs`
- Raw OpenAPI: `http://127.0.0.1:3000/api-docs.json`
- Launch scope: `http://127.0.0.1:3000/api/v1/public/launch-scope`

To use a local custom domain instead of `localhost`:

1. Add an entry such as `127.0.0.1 web-anomaly.test` to your hosts file.
2. Update `.env` so `APP_BASE_URL` and `CORS_ORIGINS` use `http://web-anomaly.test:3000`.
3. Restart `npm run dev`, then open `http://web-anomaly.test:3000`.

If you want the local domain without `:3000`, put a reverse proxy such as Nginx or Caddy in front of the app.

For this repo, a reusable local setup helper is available:

```bash
sudo ./scripts/setup-local-domain.sh anomaly-rush.com
```

That helper updates `/etc/hosts`, installs an Nginx site that proxies port `80` to the app on port `3000`, tests the config, and restarts Nginx. After that, open `http://anomaly-rush.com`.

If you use WSL, note that `/etc/hosts` may be regenerated after a restart unless disabled in `/etc/wsl.conf`. If the mapping disappears later, rerun the helper.

## Useful Commands

| Command                            | Purpose                                                                     |
| ---------------------------------- | --------------------------------------------------------------------------- |
| `npm run dev`                      | Start local development server with backend restart and browser live reload |
| `npm run dev:ui`                   | Watch and rebuild the Vue/Tailwind/Sass frontend bundle into `public/ui`    |
| `npm start`                        | Start production mode server                                                |
| `npm run build`                    | Build the current frontend bundle                                           |
| `npm run build:ui`                 | Build Vue/Tailwind/Sass assets into `public/ui`                             |
| `npm run lint`                     | Run repo-wide ESLint checks                                                 |
| `npm run format:check`             | Verify repo-wide Prettier formatting                                        |
| `npm run migrate:up`               | Apply pending database migrations                                           |
| `npm run migrate:down`             | Revert the last database migration                                          |
| `npm run migrate:status`           | Show executed and pending migrations                                        |
| `npm run migrate:create -- <name>` | Create a timestamped migration file                                         |
| `npm test`                         | Run backend API and flow tests                                              |
| `npm run test:e2e:dev`             | Run Playwright smoke tests against local app                                |
| `npm run lighthouse:ci`            | Run Lighthouse CI assertions and budgets                                    |
| `npm run sync:timeline`            | Push timeline CSV to the configured Apps Script webhook                     |

GitLab CI is currently configured in opt-in mode. Without a registered runner, normal pushes should stay local-only.
To create a pipeline later, run it manually in GitLab with `RUN_GITLAB_CI=1` after a runner exists.

`npm run dev` now starts three watchers together:

- Express via `nodemon`
- LiveReload for static/public assets
- Vite build watch for the Vue + Tailwind + Sass bundle

## Environment Notes

- Base variables are documented in [`.env.example`](./.env.example)
- For live payment setup, configure Airwallex credentials and webhook secret
- For production, set secure JWT secrets, a real database target, and explicit `CORS_ORIGINS`
- For backend monitoring, set `SENTRY_DSN` plus optional `SENTRY_ENVIRONMENT`, `SENTRY_RELEASE`, `SENTRY_SAMPLE_RATE`, and `SENTRY_TRACES_SAMPLE_RATE`
- For scale-ready deployments, optional `REDIS_*` variables enable shared rate limiting and optional `OTEL_*` variables enable trace export to an OTLP collector
- For T02 preparation, optional `LAUNCH_*` and `SUPPORT_*` variables define the Phase 1 draft launch scope, legal status, and support publication state without hard-coding them into page templates
- Production startup now fails fast unless the database target is PostgreSQL
- Development startup now applies pending migrations automatically; existing full local schemas are adopted once as the migration baseline

## Documentation Map

Start here if you want the project docs in a clean order:

- Docs index: [`docs/README.md`](./docs/README.md)
- Deployment notes: [`DEPLOYMENT.md`](./DEPLOYMENT.md)
- Security policy: [`SECURITY.md`](./SECURITY.md)
- Timeline block summary: [`docs/global-topup-project-timeline-2026.md`](./docs/global-topup-project-timeline-2026.md)
- Timeline daily log: [`docs/global-topup-project-timeline-2026.csv`](./docs/global-topup-project-timeline-2026.csv)
- Latest T01 checkpoint: [`docs/t01-repo-status-checkpoint-2026-03-25.md`](./docs/t01-repo-status-checkpoint-2026-03-25.md)

## Project Structure

```text
web-anomaly-rush/
├── src/            # Express app, controllers, middleware, models, services
├── frontend/       # Vue entry, Tailwind, and Sass source for the modern UI layer
├── public/         # Static HTML plus built browser assets served by Express
├── docs/           # Planning notes, checkpoints, references, and timeline docs
├── test/           # Automated backend/API tests
├── e2e/            # Browser smoke tests
├── scripts/        # Utility scripts such as timeline sync
├── logs/           # Runtime log location (log files ignored by Git)
└── CHANGELOG.md    # Release notes
```

## Workflow Standards

- Use `develop` as the main integration branch
- Keep commits focused and readable with Conventional Commits
- Update release markers and `CHANGELOG.md` for release-worthy batches
- Prefer short `Unreleased` summary bullets plus `<details>` toggles when a batch spans multiple change areas
- Use a short commit body for non-trivial batches so Git Rakhasa can show expandable `...` details in the commit list
- Keep docs, checkpoint notes, and timeline evidence synchronized with the code
- Run `npm test` as the minimum backend verification before pushing meaningful changes
- Prefer running `npm run lint` and `npm run format:check` before push when a batch touches shared code or docs
- Review `git status` and `git log --oneline origin/develop..HEAD` before every push
- Avoid committing runtime-generated noise such as local log files

Detailed workflow guidance lives in [`CONTRIBUTING.md`](./CONTRIBUTING.md).

## License

This project is licensed under the ISC License. See [`LICENSE`](./LICENSE) for details.

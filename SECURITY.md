# Security Policy

## Supported Scope

Web Anomaly Rush is still in active beta development. The `develop` branch is the main integration branch and may contain incomplete or stubbed integrations.

Security-sensitive areas currently include:

- authentication and token handling
- UID verification flow
- payment webhook verification
- settlement and grant state transitions
- runtime configuration and secret handling

## Reporting A Vulnerability

Please do not open public issues for suspected vulnerabilities.

Instead, report privately to the maintainers with:

- a short summary of the issue
- affected endpoint, page, or file
- reproduction steps
- expected versus actual behavior
- impact assessment if known

Until a dedicated security mailbox exists, use the private maintainer channel associated with the Rakhasa project and include `Web Anomaly Rush Security` in the subject or opening line.

## Current Security Posture

The repo currently includes:

- password hashing with bcrypt
- JWT-based auth
- route protection and input validation
- rate limiting on auth-sensitive routes
- optional Redis-backed rate limiting for multi-instance deployment
- Helmet-based HTTP hardening
- webhook signature verification for payment callbacks
- request-ID correlation on API errors and request logs
- opt-in backend Sentry monitoring with sensitive-data scrubbing hooks
- opt-in OpenTelemetry tracing baseline for later distributed diagnostics
- production fail-fast checks for strong JWT secrets and PostgreSQL-only deployment targets
- automated API coverage for auth, UID flow, settlement, and guard behavior

## Known Beta Limitations

These items are known and are being tracked as follow-up work:

- game backend integration is still stubbed
- Airwallex live production readiness is not final
- `/api-docs` is still intended for local and non-production use until production gating is added
- development-mode error responses may expose more debugging detail than a production surface should allow

## Secrets And Local Safety

- Never commit `.env` or provider credentials.
- Use strong `JWT_SECRET` and `JWT_REFRESH_SECRET` values outside local development.
- Production deployment is expected to use PostgreSQL; SQLite remains for local development only.
- Treat runtime logs as local artifacts; they are not part of the intended repository history.

## Verification Baseline

Before shipping security-related changes, run at minimum:

```bash
npm test
```

For browser-facing changes, also run:

```bash
npm run test:e2e:dev
```

---
name: validate-deployment
description: Pre-deployment validation checklist
---

# Deployment Validation Command

## Execute

```bash
npm run mcp:env-check
npm run lint
npm run build:ui
npm run test:api:supertest
npm run test:e2e
npm run migrate:status
npm run openapi:lint
```

## Checklist

- [ ] Environment variables configured
- [ ] No lint errors
- [ ] UI build successful
- [ ] API tests passing
- [ ] E2E tests passing
- [ ] Migrations up to date
- [ ] OpenAPI spec valid
- [ ] No security vulnerabilities (npm audit)
- [ ] Git branch is develop/main
- [ ] Version bumped in package.json

## Production-Specific

```bash
# Verify production environment
NODE_ENV=production npm run mcp:env-check

# Check SSL/HTTPS configuration
# Verify database connection (PostgreSQL)
# Test webhook URL accessibility
```

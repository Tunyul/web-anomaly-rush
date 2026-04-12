---
name: security-audit
description: Perform comprehensive security audit including headers, JWT, rate limits, and webhook verification
---

# Security Audit Skill

## Purpose

Automated security validation for the Anomaly Rush top-up portal.

## 1. Security Headers Check

### Expected Headers

```bash
curl -I http://localhost:3000
```

**Required Headers:**

- `Strict-Transport-Security`: max-age=31536000; includeSubDomains; preload (production)
- `X-Content-Type-Options`: nosniff
- `X-Frame-Options`: DENY or SAMEORIGIN
- `X-XSS-Protection`: 1; mode=block
- `Content-Security-Policy`: Properly configured
- `Permissions-Policy`: camera=(), microphone=(), geolocation=(), payment=()
- `Referrer-Policy`: strict-origin-when-cross-origin

**Check with Helmet:**

```javascript
// Verify helmet configuration in src/app.js
const helmet = require('helmet');
app.use(helmet(buildHelmetOptions()));
```

## 2. JWT Security Validation

### Token Strength

```bash
# Check JWT_SECRET length (minimum 32 characters)
npm run mcp:env-check
```

### Token Expiration

```javascript
// Verify expiration settings
const config = require('./src/config/env');
console.log('JWT_EXPIRES_IN:', config.jwt.expiresIn);
console.log('JWT_REFRESH_EXPIRES_IN:', config.jwt.refreshExpiresIn);
```

**Expected:**

- Access token: 15m - 1h
- Refresh token: 7d - 30d

### Token Refresh Rotation

```bash
# Test refresh token reuse detection
curl -X POST http://localhost:3000/api/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refresh_token": "<TOKEN>"}'

# Use same token again - should fail
curl -X POST http://localhost:3000/api/v1/auth/refresh \
  -H "Content-Type: application/json" \
  -d '{"refresh_token": "<TOKEN>"}'
```

Expected: Second request returns 401 (token rotated/invalidated)

## 3. Rate Limiting Tests

### API Rate Limit

```bash
# Send 101 requests in 15 minutes (limit: 100)
for i in {1..101}; do
  curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/v1/public/launch-scope
done
```

Expected: 101st request returns 429 Too Many Requests

### Auth Rate Limit

```bash
# Test login rate limiting (limit: 10/15min in production)
for i in {1..11}; do
  curl -s -o /dev/null -w "%{http_code}" -X POST http://localhost:3000/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"wrong"}'
done
```

Expected: 11th request returns 429

### Custom Rate Limit Store

```bash
# Verify Redis rate limiting (if configured)
npm run mcp:env-check | grep -i redis
```

## 4. Webhook Security

### HMAC Verification

```bash
# Test with invalid signature
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "X-Signature: invalid_signature" \
  -d '{"event_id":"evt_123","event_type":"payment_intent.succeeded","data":{}}'
```

Expected: 401 Unauthorized

### Timing-Safe Comparison

```javascript
// Verify implementation in airwallexService.js
const crypto = require('crypto');
crypto.timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
```

## 5. SQL Injection Prevention

### Test Input Validation

```bash
# Test product ID injection
curl -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small; DROP TABLE users;"}'
```

Expected: 400 Bad Request, no SQL execution

### Verify Sequelize Parameterization

```javascript
// Check all queries use parameterized inputs
// No raw string concatenation in SQL queries
```

## 6. XSS Prevention

### Test Input Sanitization

```bash
# Test username XSS
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"<script>alert(1)</script>@test.com","password":"Test1234!"}'
```

Expected: Email rejected or sanitized

### CSP Headers

```bash
curl -I http://localhost:3000 | grep -i content-security-policy
```

Expected: scriptSrc limited to 'self' and trusted CDNs

## 7. CORS Configuration

### Test Allowed Origins

```bash
curl -X OPTIONS http://localhost:3000/api/v1/topup/create-order \
  -H "Origin: https://evil.com" \
  -H "Access-Control-Request-Method: POST"
```

Expected: No CORS headers or error (blocked)

```bash
curl -X OPTIONS http://localhost:3000/api/v1/topup/create-order \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: POST"
```

Expected: CORS headers present (allowed)

## 8. Database Security

### Verify Row Locking

```javascript
// Check checkout uses SELECT ... FOR SHARE
const { Op } = require('sequelize');
const user = await User.findOne({
  where: { id: userId },
  lock: Transaction.LOCK.SHARE,
});
```

### ACID Transactions

```javascript
// Verify settlement uses transactions
await sequelize.transaction(async (transaction) => {
  // All state changes within transaction
});
```

## 9. Audit Checklist

- [ ] Security headers present and correct
- [ ] JWT_SECRET minimum 32 characters
- [ ] Token expiration configured
- [ ] Refresh token rotation working
- [ ] Rate limiting active (API + Auth)
- [ ] Webhook HMAC verification enforced
- [ ] Timing-safe comparison used
- [ ] SQL injection prevented (parameterized queries)
- [ ] XSS prevention active (CSP + sanitization)
- [ ] CORS properly configured
- [ ] Row locking during checkout
- [ ] ACID transactions for critical operations
- [ ] No sensitive data in logs
- [ ] No secrets in code or frontend

## 10. Automated Scan

```bash
# Run comprehensive security check
npm run mcp:env-check
npm run lint
npm run test:api:supertest

# Check for vulnerabilities
npm audit

# Verify no secrets in codebase
grep -r "API_KEY\|SECRET\|TOKEN" src/ --exclude-dir=node_modules | grep -v "config\|\.env"
```

## Remediation Actions

### If Rate Limiting Fails

```bash
# Check Redis connection
npm run mcp:env-check | grep -i redis

# Verify rateLimitStore configuration
cat src/config/rateLimitStore.js
```

### If Webhook Verification Fails

```bash
# Verify webhook secret
npm run mcp:env-check | grep -i webhook

# Check HMAC implementation
cat src/services/airwallexService.js | grep -A 10 "verifySignature"
```

### If JWT Issues

```bash
# Regenerate secrets (minimum 32 chars)
openssl rand -hex 32

# Update .env
JWT_SECRET=<new_secret>
JWT_REFRESH_SECRET=<new_secret>
```

# Security Hardening Checklist

Checklist keamanan untuk production deployment web-anomaly-rush.

## Pre-Deployment Security Audit

### 1. Environment Variables

- [ ] **JWT Secrets**: Minimal 64 karakter hex, generated dengan `crypto.randomBytes(48)`
- [ ] **Database Password**: Kuat, minimal 16 karakter dengan mixed case + numbers + symbols
- [ ] **Airwallex Credentials**: Production keys (bukan demo/sandbox)
- [ ] **No Secrets in Code**: Grep untuk pattern secret/API key di source code
- [ ] **.env Not Committed**: Pastikan `.env` ada di `.gitignore`

```bash
# Check for hardcoded secrets
grep -r "sk_live\|api_key\|secret" src/ --include="*.js" | grep -v "config/"
grep -r "AIRWALLEX_" . --include="*.js" | grep -v "config/env.js"
```

### 2. Database Security

- [ ] **PostgreSQL over SQLite** untuk production
- [ ] **SSL Connection** ke database (`DB_SSL=true`)
- [ ] **Database User Least Privilege**: Tidak pakai superuser
- [ ] **Connection Pooling**: Configured di Sequelize
- [ ] **Backup Encrypted**: Encryption at rest untuk backup files

```sql
-- Verify SSL connection
SHOW ssl;

-- Check user privileges
\du anomaly_user
```

### 3. API Security

#### Authentication & Authorization

- [ ] JWT access token expiry: 15 menit (default)
- [ ] Refresh token expiry: 7 hari (default)
- [ ] Refresh cookies: `Secure`, `HttpOnly`, `SameSite=Lax`
- [ ] Rate limiting aktif untuk semua endpoints

#### Rate Limiting

```javascript
// General API: 100 requests / 15 min
// Auth endpoints: 10-150 requests / 15 min (adaptive)
// Token refresh: 30-300 requests / 15 min
```

- [ ] Redis backend untuk rate limiting (multi-instance support)
- [ ] Rate limit headers returned in responses

#### Input Validation

- [ ] `express-validator` middleware on all POST endpoints
- [ ] Product ID whitelist validation
- [ ] Payment method whitelist
- [ ] SQL injection protection via Sequelize ORM
- [ ] XSS protection via Helmet CSP

### 4. Webhook Security

- [ ] **Signature Verification**: HMAC-SHA256 dengan timing-safe comparison
- [ ] **Raw Body Preservation**: Captured before JSON parsing
- [ ] **Idempotency**: Multi-layer (early exit + unique constraints + transaction rollback)
- [ ] **IP Whitelist** (optional): Restrict webhook source IPs

```javascript
// Verify in airwallexService.verifyWebhookSignature()
crypto.timingSafeEqual(expectedHash, incomingHash);
```

### 5. Settlement Security

- [ ] **ACID Transactions**: All settlement operations in single DB transaction
- [ ] **Row Locking**: `SELECT ... FOR SHARE` during checkout
- [ ] **Unique Constraints**: `order_id` and `transaction_id` uniqueness
- [ ] **Audit Trail**: Every state change logged to AuditLog
- [ ] **No Frontend Grants**: All wallet updates backend-only
- [ ] **Manual Review Fallback**: Failed grants go to review, not silently dropped

### 6. HTTPS & TLS

- [ ] **HTTPS Only**: HTTP redirects to HTTPS (301)
- [ ] **TLS 1.2+**: Disable older protocols
- [ ] **Strong Cipher Suites**: Modern cipher configuration
- [ ] **HSTS Header**: `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- [ ] **Certificate Auto-Renewal**: Let's Encrypt with cron job

```nginx
ssl_protocols TLSv1.2 TLSv1.3;
ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256;
ssl_prefer_server_ciphers off;
```

### 7. Security Headers (Helmet.js)

Current Helmet configuration verified:

- [ ] `X-Content-Type-Options: nosniff`
- [ ] `X-Frame-Options: SAMEORIGIN`
- [ ] `X-XSS-Protection: 1; mode=block`
- [ ] `Content-Security-Policy`: Configured for static assets
- [ ] `Referrer-Policy`: Set appropriately
- [ ] `Permissions-Policy`: Camera, microphone, geolocation disabled

Verify headers:

```bash
curl -I https://your-domain.com
```

### 8. CORS Configuration

- [ ] **Whitelist Origins**: Only production domains allowed
- [ ] **Credentials**: Allowed for authenticated requests
- [ ] **Methods**: GET, POST, OPTIONS only
- [ ] **Headers**: Standard headers + Authorization

```javascript
// In app.js
cors({
  origin: config.corsOrigins,
  credentials: true,
});
```

### 9. Logging & Monitoring

- [ ] **No Sensitive Data in Logs**: Passwords, tokens, secrets excluded
- [ ] **Error Tracking**: Sentry integration active
- [ ] **Access Logs**: Morgan HTTP logger enabled
- [ ] **Audit Logs**: All critical actions logged to database
- [ ] **Log Rotation**: Configured to prevent disk exhaustion

Check logging:

```bash
# Verify no secrets in logs
grep -i "secret\|password\|token" logs/combined.log | head -5

# Check log rotation
ls -la /etc/logrotate.d/web-anomaly-rush
```

### 10. File System Security

- [ ] **Non-Root User**: Application runs as `nodejs` user (UID 1001)
- [ ] **File Permissions**: `.env` chmod 600, logs chmod 755
- [ ] **Read-Only Filesystem**: Where possible (Docker)
- [ ] **No Write Access**: Except logs directory

```bash
# Verify permissions
ls -la .env
ls -la logs/
id  # Should show non-root user
```

### 11. Dependency Security

- [ ] **npm audit**: No high/critical vulnerabilities
- [ ] **Lock File**: `package-lock.json` committed
- [ ] **Regular Updates**: Monthly dependency review

```bash
npm audit
npm audit fix  # Fix auto-fixable issues
```

### 12. Process Security

- [ ] **No New Privileges**: `NoNewPrivileges=true` in systemd
- [ ] **System Call Filtering**: Seccomp profile (Docker)
- [ ] **Resource Limits**: Memory/CPU limits configured
- [ ] **Graceful Shutdown**: SIGTERM handler implemented

---

## Post-Deployment Security Verification

### Penetration Testing Checklist

Run these tests after deployment:

#### 1. Authentication Tests

```bash
# Test brute force protection (should be rate limited)
for i in {1..20}; do
  curl -X POST https://your-domain.com/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"wrong"}'
done
```

#### 2. Authorization Tests

```bash
# Access protected endpoint without token (should return 401)
curl https://your-domain.com/api/v1/users/wallet

# Access admin endpoint as regular user (should return 403)
curl -H "Authorization: Bearer USER_TOKEN" \
  https://your-domain.com/api/v1/admin/overview
```

#### 3. Injection Tests

```bash
# SQL injection attempt (should be safe via ORM)
curl -X POST https://your-domain.com/api/v1/topup/create-order \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small; DROP TABLE users;--","payment_method":"card"}'

# XSS attempt (should be sanitized)
curl -X POST https://your-domain.com/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"<script>alert(1)</script>@test.com","password":"Test1234!"}'
```

#### 4. Webhook Security Tests

```bash
# Invalid signature (should return 403)
curl -X POST https://your-domain.com/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: invalid" \
  -d '{"data":{}}'

# Replay attack (duplicate webhook should return already_processed)
curl -X POST https://your-domain.com/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: VALID_SIGNATURE" \
  -d '{"data":{"merchant_order_id":"EXISTING_ORDER"}}'
```

#### 5. Rate Limiting Tests

```bash
# Hit rate limit (should return 429 after threshold)
for i in {1..150}; do
  curl -s -o /dev/null -w "%{http_code}" \
    https://your-domain.com/api/v1/auth/login
done
```

---

## Incident Response Plan

### If Security Breach Detected:

1. **Immediate Actions**
   - Rotate all secrets (JWT, Airwallex, DB passwords)
   - Revoke all active sessions
   - Enable maintenance mode

2. **Investigation**
   - Check audit logs for suspicious activity
   - Review Sentry error reports
   - Analyze access logs for unusual patterns

3. **Containment**
   - Block suspicious IPs
   - Disable compromised accounts
   - Patch vulnerability

4. **Recovery**
   - Restore from clean backup if needed
   - Notify affected users
   - Update security measures

5. **Post-Incident**
   - Document incident timeline
   - Update security checklist
   - Implement additional safeguards

---

## Compliance Notes

### Data Protection

- [ ] **GDPR**: User data deletion endpoint available
- [ ] **Privacy Policy**: Published at `/privacy`
- [ ] **Terms of Service**: Published at `/terms`
- [ ] **Refund Policy**: Published at `/refund`

### Payment Compliance

- [ ] **PCI DSS**: No card data stored (handled by Airwallex)
- [ ] **Webhook Verification**: Signature validation mandatory
- [ ] **Audit Trail**: All transactions logged

---

## Security Contact

Report security vulnerabilities to:

- **Email**: security@your-domain.com
- **Response Time**: Within 48 hours
- **Bug Bounty**: (if applicable)

---

Last updated: 2026-04-11
Version: 1.6.0-beta.5

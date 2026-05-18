# Developer Mode - Akses Development & Security Configuration

**Tanggal:** 2026-05-17  
**Status:** Draft untuk implementasi

---

## OVERVIEW

Dokumentasi ini menjelaskan cara mengaktifkan **Developer Mode** untuk membuka semua akses selama development, dan prosedur untuk mematikannya sebelum production deployment.

---

## DEVELOPER MODE CONFIGURATION

### 1. Environment Variables (.env)

Tambahkan variabel berikut ke file `.env` untuk development:

```bash
# ============================================
# DEVELOPER MODE SETTINGS
# ============================================

# Aktifkan developer mode (true = bypass auth, false = normal auth)
DEV_MODE=true

# Bypass authentication untuk semua protected routes
DEV_BYPASS_AUTH=true

# Auto-login sebagai admin user (untuk testing admin panel)
DEV_AUTO_LOGIN_ADMIN=true

# Skip UID verification requirement untuk top-up
DEV_SKIP_UID_VERIFICATION=true

# Enable mock payment URLs (tidak redirect ke provider real)
AIRWALLEX_MOCK_MODE=true

# Disable rate limiting untuk testing
DEV_DISABLE_RATE_LIMIT=true

# Enable verbose logging
LOG_LEVEL=debug

# CORS permissive untuk development
CORS_ORIGINS=*
```

### 2. Middleware Modifications

#### A. Auth Bypass Middleware

File: `src/middleware/auth.js`

```javascript
const config = require('../config/env');

// Developer mode check
const isDevMode = () => {
  return (
    config.env === 'development' &&
    process.env.DEV_MODE === 'true' &&
    process.env.DEV_BYPASS_AUTH === 'true'
  );
};

const verifyToken = async (req, res, next) => {
  // BYPASS AUTH IN DEV MODE
  if (isDevMode()) {
    console.warn('[DEV MODE] Authentication bypassed');

    // Create mock user context
    req.user = {
      id: process.env.DEV_AUTO_LOGIN_ADMIN === 'true' ? 1 : 999,
      username: 'dev_user',
      email: 'dev@example.com',
      role: process.env.DEV_AUTO_LOGIN_ADMIN === 'true' ? 'admin' : 'user',
      is_active: true,
    };

    return next();
  }

  // Normal authentication flow
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json(AUTH_TOKEN_MISSING_RESPONSE);
  }

  // ... rest of normal auth logic
};

const requireAdmin = async (req, res, next) => {
  // BYPASS ADMIN CHECK IN DEV MODE
  if (isDevMode() && process.env.DEV_AUTO_LOGIN_ADMIN === 'true') {
    console.warn('[DEV MODE] Admin access bypassed');

    req.adminUser = {
      id: 1,
      username: 'dev_admin',
      role: 'admin',
      is_active: true,
    };

    return next();
  }

  // Normal admin check
  try {
    const user = await User.findByPk(req.user?.id, {
      attributes: ['id', 'role', 'is_active'],
    });

    if (!user || !user.is_active || user.role !== 'admin') {
      return res.status(403).json(AUTH_ADMIN_REQUIRED_RESPONSE);
    }

    req.adminUser = user;
    next();
  } catch (error) {
    next(error);
  }
};
```

#### B. UID Verification Bypass

File: `src/controllers/topupController.js` atau service layer

```javascript
const config = require('../config/env');

const shouldSkipUidVerification = () => {
  return config.env === 'development' && process.env.DEV_SKIP_UID_VERIFICATION === 'true';
};

// In createOrder function
if (!shouldSkipUidVerification()) {
  // Normal UID verification flow
  if (!user.game_uid || user.uid_status !== 'verified') {
    return res.status(403).json({
      error: 'Verified Game UID required',
      code: 'UID_NOT_VERIFIED',
    });
  }
} else {
  console.warn('[DEV MODE] UID verification skipped');
}
```

#### C. Rate Limiting Bypass

File: `src/app.js`

```javascript
const config = require('./config/env');

// Conditional rate limiting
const createLimiter = (options) => {
  if (config.env === 'development' && process.env.DEV_DISABLE_RATE_LIMIT === 'true') {
    console.warn('[DEV MODE] Rate limiting disabled');
    return (req, res, next) => next(); // No-op middleware
  }

  return rateLimit(options);
};

const authLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: config.env === 'production' ? 10 : 150,
  // ... other options
});
```

### 3. Frontend Dev Helpers

#### A. Auto-fill Login Form

File: `public/js/features/auth.js` atau Vue component

```javascript
// Developer mode auto-fill
if (window.location.hostname === 'localhost' && process.env.NODE_ENV === 'development') {
  document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    if (emailInput && passwordInput) {
      emailInput.value = 'admin@example.com';
      passwordInput.value = 'devpassword123';

      console.log('[DEV MODE] Login form auto-filled');
    }
  });
}
```

#### B. Mock Payment Flow

File: `public/js/features/topup.js`

```javascript
const handleCheckout = async (orderData) => {
  if (process.env.AIRWALLEX_MOCK_MODE === 'true') {
    console.log('[DEV MODE] Using mock payment flow');

    // Simulate payment success immediately
    setTimeout(() => {
      simulateWebhookCallback(orderData.orderId, 'paid');
    }, 2000);

    return;
  }

  // Normal payment redirect
  window.location.href = orderData.payment_url;
};
```

---

## SECURITY CHECKLIST - SEBELUM PRODUCTION

### 🔴 CRITICAL - WAJIB DIMATIKAN

Sebelum deploy ke production, pastikan SEMUA developer mode features dimatikan:

#### 1. Environment Variables (.env.production)

```bash
# ❌ HAPUS ATAU SET FALSE
DEV_MODE=false
DEV_BYPASS_AUTH=false
DEV_AUTO_LOGIN_ADMIN=false
DEV_SKIP_UID_VERIFICATION=false
DEV_DISABLE_RATE_LIMIT=false

# ✅ PASTIKAN TRUE/SECURE
AIRWALLEX_MOCK_MODE=false
LOG_LEVEL=info
CORS_ORIGINS=https://yourdomain.com
AUTH_REFRESH_COOKIE_SECURE=true
```

#### 2. Code Verification

Check semua file berikut TIDAK ADA dev mode bypass:

- [ ] `src/middleware/auth.js` - Tidak ada `isDevMode()` checks
- [ ] `src/controllers/topupController.js` - UID verification aktif
- [ ] `src/app.js` - Rate limiting aktif
- [ ] `src/routes/*.js` - Semua protected routes menggunakan `verifyToken`
- [ ] Frontend JS files - Tidak ada auto-fill credentials

#### 3. Database Check

```sql
-- Pastikan tidak ada dev/test users di production
SELECT id, username, email, role FROM users WHERE email LIKE '%dev%' OR email LIKE '%test%';

-- Hapus jika ada
DELETE FROM users WHERE email IN ('dev@example.com', 'test@example.com');
```

#### 4. API Security Test

Run automated security tests:

```bash
# Test 1: Protected route tanpa token harus return 401
curl -X GET http://yourdomain.com/api/v1/users/game-uid
# Expected: {"error":"Authentication required.","code":"AUTH_TOKEN_MISSING"}

# Test 2: Admin route dengan user biasa harus return 403
curl -X GET http://yourdomain.com/api/v1/admin/overview \
  -H "Authorization: Bearer USER_TOKEN"
# Expected: {"error":"Admin access required.","code":"AUTH_ADMIN_REQUIRED"}

# Test 3: Top-up tanpa UID verified harus return 403
curl -X POST http://yourdomain.com/api/v1/topup/create-order \
  -H "Authorization: Bearer USER_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small"}'
# Expected: {"error":"Verified Game UID required","code":"UID_NOT_VERIFIED"}

# Test 4: Rate limiting harus aktif
for i in {1..20}; do
  curl -X POST http://yourdomain.com/api/v1/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@test.com","password":"wrong"}'
done
# Expected: Setelah 10 attempts, return 429 Too Many Requests
```

#### 5. Frontend Security Check

- [ ] Tidak ada hardcoded credentials di JavaScript files
- [ ] Console logs sensitive data removed
- [ ] Dev helper functions removed/disabled
- [ ] Mock payment flows disabled

#### 6. Environment Validation

File: `src/config/env.js` (sudah ada validation)

```javascript
// Production validation sudah ada di line 231-247
if (config.env === 'production') {
  if (isWeakSecret(config.jwtSecret)) {
    throw new Error('JWT_SECRET must be set to a secure value in production.');
  }

  if (isWeakSecret(config.jwtRefreshSecret)) {
    throw new Error('JWT_REFRESH_SECRET must be set to a secure value in production.');
  }

  if (config.db.dialect !== 'postgres') {
    throw new Error('Production deployments must use PostgreSQL.');
  }
}
```

Tambahkan validation untuk dev mode flags:

```javascript
if (config.env === 'production') {
  // Existing validations...

  // NEW: Ensure dev mode is disabled
  if (process.env.DEV_MODE === 'true') {
    throw new Error('DEV_MODE must be false in production.');
  }

  if (process.env.DEV_BYPASS_AUTH === 'true') {
    throw new Error('DEV_BYPASS_AUTH must be false in production.');
  }

  if (process.env.AIRWALLEX_MOCK_MODE !== 'false') {
    throw new Error('AIRWALLEX_MOCK_MODE must be false in production.');
  }
}
```

---

## DEPLOYMENT PROCEDURE

### Step-by-Step Production Deployment

1. **Create .env.production**

   ```bash
   cp .env.example .env.production
   # Edit dengan values production yang aman
   ```

2. **Verify Dev Mode Disabled**

   ```bash
   grep -E "DEV_MODE|DEV_BYPASS|MOCK_MODE" .env.production
   # Semua harus false atau tidak ada
   ```

3. **Build UI**

   ```bash
   npm run build:ui
   ```

4. **Run Security Tests**

   ```bash
   npm run test:api:supertest
   npm run test:e2e
   ```

5. **Deploy**

   ```bash
   NODE_ENV=production npm start
   ```

6. **Post-Deployment Verification**
   - Test login flow
   - Test protected routes
   - Test admin access control
   - Test payment flow (real provider)
   - Monitor logs untuk errors

---

## ROLLBACK PROCEDURE

Jika terjadi masalah setelah disable dev mode:

1. **Immediate Rollback**

   ```bash
   # Set dev mode temporary untuk debugging
   export DEV_MODE=true
   export DEV_BYPASS_AUTH=true
   npm restart
   ```

2. **Debug Issue**
   - Check logs: `tail -f logs/combined.log`
   - Identify root cause
   - Fix issue

3. **Re-deploy dengan Fix**
   - Disable dev mode lagi
   - Deploy fix
   - Verify

---

## MONITORING & ALERTS

Setup monitoring untuk detect dev mode accidentally enabled:

### Log Monitoring

```javascript
// src/middleware/auth.js
const verifyToken = async (req, res, next) => {
  if (isDevMode()) {
    logger.warn('⚠️  DEV MODE ACTIVE - Authentication bypassed', {
      ip: req.ip,
      path: req.path,
      timestamp: new Date().toISOString(),
    });
  }

  // ... rest of logic
};
```

### Alert Rules

Setup alerts untuk:

- ⚠️ Warning log mengandung "DEV MODE"
- 🚨 Production environment dengan DEV_MODE=true
- 🚨 Failed authentication attempts spike
- 🚨 Unusual admin access patterns

---

## TESTING CHECKLIST

### Development Testing (Dev Mode ON)

- [ ] Can access all pages without login
- [ ] Admin panel accessible without admin account
- [ ] Top-up works without UID verification
- [ ] Mock payment flow completes successfully
- [ ] No rate limiting on any endpoint
- [ ] Verbose logging shows all operations

### Production Testing (Dev Mode OFF)

- [ ] Protected routes return 401 without token
- [ ] Admin routes return 403 for non-admin users
- [ ] Top-up requires verified UID
- [ ] Real payment provider integration works
- [ ] Rate limiting active on auth endpoints
- [ ] Only error/warning logs in production

---

## TROUBLESHOOTING

### Issue: Dev mode still active in production

**Solution:**

```bash
# Check environment
echo $NODE_ENV
echo $DEV_MODE

# Check .env file
cat .env.production | grep DEV

# Restart with correct env
NODE_ENV=production pm2 restart web-anomaly-rush
```

### Issue: Cannot access admin panel after disabling dev mode

**Solution:**

```bash
# Create admin user via CLI
node scripts/seed_admin.js

# Or via database
sqlite3 database.sqlite
INSERT INTO users (username, email, password_hash, role, is_active)
VALUES ('admin', 'admin@domain.com', '$2b$10$...', 'admin', 1);
```

### Issue: Payment flow failing after disabling mock mode

**Solution:**

```bash
# Verify Airwallex credentials
echo $AIRWALLEX_CLIENT_ID
echo $AIRWALLEX_API_KEY
echo $AIRWALLEX_WEBHOOK_SECRET

# Test webhook endpoint
curl -X POST http://yourdomain.com/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -d '{"test": "data"}'
```

---

## BEST PRACTICES

1. **Never commit .env files** - Sudah ada di `.gitignore`
2. **Use separate env files** - `.env.development`, `.env.staging`, `.env.production`
3. **Document all dev-only features** - Seperti dokumen ini
4. **Automate security checks** - CI/CD pipeline validation
5. **Regular security audits** - Quarterly review of auth/access controls
6. **Monitor production logs** - Setup alerts for suspicious activity
7. **Keep dev mode minimal** - Only what's needed for development
8. **Test without dev mode regularly** - Weekly test dengan dev mode OFF

---

## RELATED DOCUMENTATION

- [Security Hardening Guide](./guides/security-hardening.md)
- [Production Deployment Guide](./guides/production-deployment.md)
- [API Contract Documentation](./specs/WEB_TOPUP_API_CONTRACT.md)
- [Authentication Flow](./references/WEB_AGENT_HANDOFF_ID.md)

---

## CHANGELOG

| Date       | Version | Changes               | Author       |
| ---------- | ------- | --------------------- | ------------ |
| 2026-05-17 | 1.0.0   | Initial documentation | AI Assistant |

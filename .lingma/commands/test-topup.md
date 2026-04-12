---
name: test-topup
description: Run complete top-up flow tests including API tests, E2E tests, and webhook simulation. Use after making changes to payment or settlement logic.
---

# Top-Up Flow Testing

## Workflow

1. **Run API tests**: Test backend endpoints with Supertest
2. **Run E2E tests**: Test full browser flow with Playwright
3. **Test webhook flow**: Simulate Airwallex webhook callbacks
4. **Check coverage**: Verify critical paths are tested

## Commands

```bash
# Step 1: API Tests (Supertest)
npm run test:api:supertest

# Step 2: E2E Tests (Playwright)
npm run test:e2e

# Step 3: Webhook Flow Test
node scripts/test-webhook-flow.js --all

# Step 4: Catalog Integrity Test
npm test -- test/catalog.test.js
```

## Expected Output

### API Tests

```
✓ POST /api/v1/topup/create-order - creates pending order
✓ POST /api/v1/topup/webhook - processes successful payment
✓ GET /api/v1/products - returns live catalog
✓ Duplicate webhook returns already_processed

Tests: 15 passed, 15 total
```

### E2E Tests

```
✓ Landing page loads correctly
✓ User can navigate to top-up page
✓ Product selection works
✓ Order creation redirects to payment
✓ Order status updates after payment

Tests: 8 passed, 8 total
```

### Webhook Test

```
✓ Signature verification passes
✓ Settlement completes successfully
✓ Grant applied to user wallet
✓ Duplicate webhook rejected
✓ Audit log created

Webhook flow: PASSED
```

## Test Specific Scenarios

### Test Single Product Purchase

```bash
node scripts/test-webhook-flow.js \
  --product-id gems_standard \
  --amount 45000 \
  --status SUCCESS
```

### Test Duplicate Webhook Protection

```bash
# Send same webhook twice
node scripts/test-webhook-flow.js \
  --order-id TEST_ORDER_123 \
  --duplicate

# Expected: Second webhook returns "already_processed"
```

### Test Invalid Signature

```bash
node scripts/test-webhook-flow.js \
  --order-id TEST_ORDER_456 \
  --invalid-signature

# Expected: Webhook rejected with 401 error
```

### Test Failed Payment

```bash
node scripts/test-webhook-flow.js \
  --product-id gems_big \
  --status FAILED

# Expected: Order status = failed, no grant applied
```

## Manual Testing Checklist

### Landing Page

- [ ] Hero section renders with real data (no placeholders)
- [ ] All 6 sections visible and styled correctly
- [ ] Language switch works (ID ↔ EN)
- [ ] Smooth scroll navigation functional
- [ ] Store badges (Google Play, App Store) visible

### Top-Up Portal

- [ ] User must login before accessing top-up
- [ ] Product catalog displays 7 products correctly
- [ ] Prices match ShopCatalog.gd exactly
- [ ] UID verification required before checkout
- [ ] Create order returns payment URL
- [ ] Order status tracking works

### Payment Flow

- [ ] Redirect to Airwallex payment page
- [ ] Webhook received and verified
- [ ] Settlement completes within 5 seconds
- [ ] User balance updated correctly
- [ ] Audit log entry created
- [ ] No double-credit on duplicate webhooks

### Error Handling

- [ ] Invalid product ID rejected
- [ ] Insufficient balance handled gracefully
- [ ] Network timeout shows retry option
- [ ] Webhook signature mismatch logged
- [ ] Database errors trigger manual review

## Debugging Failed Tests

### API Test Failures

```bash
# Run with verbose output
NODE_ENV=test npm test -- --verbose

# Check test database
ls -la test*.sqlite

# Reset test database
rm -f test*.sqlite
npm run migrate:up
```

### E2E Test Failures

```bash
# Run with browser visible
npm run test:e2e -- --headed

# Run specific test file
npx playwright test e2e/smoke.spec.js

# Check test results
open playwright-report/index.html
```

### Webhook Test Failures

```bash
# Check webhook logs
tail -f logs/error.log | grep webhook

# Verify signature secret
echo $WEBHOOK_SIGNATURE_SECRET

# Test signature generation
node scripts/generate-webhook-signature.js --payload scripts/sample-webhook-payload.json
```

## Coverage Requirements

Minimum coverage for top-up module:

- **Lines**: 80%+
- **Branches**: 75%+
- **Functions**: 85%+
- **Statements**: 80%+

Check coverage:

```bash
npm test -- --coverage --collectCoverageFrom='src/services/topupSettlementService.js'
```

## Continuous Integration

These tests run automatically in GitLab CI:

```yaml
# .gitlab-ci.yml
test:api:
  script:
    - npm run test:api:supertest

test:e2e:
  script:
    - npm run test:e2e
  artifacts:
    reports:
      junit: playwright-report/results.xml
```

## Files Reference

- API tests: `test/supertest.test.js`, `test/api.test.js`
- E2E tests: `e2e/smoke.spec.js`, `e2e/a11y.spec.js`
- Webhook test: `scripts/test-webhook-flow.js`
- Signature generator: `scripts/generate-webhook-signature.js`
- Sample payload: `scripts/sample-webhook-payload.json`
- Catalog test: `test/catalog.test.js`

---

**Goal**: All top-up flow tests pass with zero failures, ensuring payment processing is secure, idempotent, and reliable.

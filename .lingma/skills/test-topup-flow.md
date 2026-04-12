---
name: test-topup-flow
description: Run comprehensive top-up flow tests including order creation, payment simulation, and webhook settlement
---

# Top-up Flow Testing Skill

## Purpose

Automate end-to-end testing of the complete top-up flow from order creation to settlement.

## Workflow

### 1. Environment Check

```bash
npm run mcp:env-check
npm run mcp:api-list
```

### 2. Database Reset (Development Only)

```bash
npm run mcp:db-reset
npm run migrate:up
npm run seed
```

### 3. Create Test User & Verify UID

```bash
# Register test user
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@anomaly.dev","password":"Test1234!"}'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@anomaly.dev","password":"Test1234!"}'

# Verify Game UID (simulation)
curl -X POST http://localhost:3000/api/v1/users/game-uid \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"game_uid":"PLAYER123"}'
```

### 4. Create Top-up Order

```bash
# Test with gems_small product
curl -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small"}'
```

### 5. Simulate Payment Success

```bash
# Use simulation endpoint (dev only)
curl -X POST http://localhost:3000/api/v1/topup/simulate-success \
  -H "Content-Type: application/json" \
  -d '{"order_id":"<ORDER_ID>"}'
```

### 6. Verify Settlement

```bash
# Check order status
curl -X GET http://localhost:3000/api/v1/topup/orders/<ORDER_ID> \
  -H "Authorization: Bearer <TOKEN>"

# Check wallet balance
curl -X GET http://localhost:3000/api/v1/users/wallet \
  -H "Authorization: Bearer <TOKEN>"

# Check audit logs
curl -X GET http://localhost:3000/api/v1/admin/audit-logs \
  -H "Authorization: Bearer <ADMIN_TOKEN>"
```

### 7. Run Automated Tests

```bash
npm run test:api:supertest
npm run test:e2e
```

## Validation Checklist

- [ ] Order created with PENDING status
- [ ] Payment session generated
- [ ] Webhook received and verified
- [ ] Settlement processed (PAID → GRANTING → SUCCESS)
- [ ] Wallet balance updated correctly
- [ ] Grant ledger entry created
- [ ] Audit log recorded
- [ ] Idempotency check prevents double-credit

## Expected Products

- `gems_small`: 100 gems
- `gems_standard`: 500 gems
- `gems_big`: 1500 gems
- `gems_mega`: 5000 gems
- `starter_bundle`: 200 gems + bonus
- `progress_bundle`: 1000 gems + bonus
- `cosmetic_bundle`: Exclusive skin

## Error Scenarios to Test

- Invalid product ID
- Unverified UID
- Duplicate webhook
- Payment failure
- Game backend timeout

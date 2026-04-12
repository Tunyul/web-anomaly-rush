---
name: simulate-webhook
description: Simulate Airwallex webhook events for testing settlement flow
---

# Webhook Simulation Skill

## Purpose

Test webhook handling without real payment provider interactions.

## Webhook Event Types

### 1. Payment Success

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "X-Signature: <HMAC_SIGNATURE>" \
  -d '{
    "event_id": "evt_123456",
    "event_type": "payment_intent.succeeded",
    "data": {
      "id": "pi_789012",
      "status": "succeeded",
      "amount": 10000,
      "currency": "IDR",
      "metadata": {
        "order_id": "order_abc123",
        "product_id": "gems_small",
        "user_id": "user_456"
      }
    },
    "created_at": "2026-04-11T12:00:00Z"
  }'
```

### 2. Payment Failed

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "X-Signature: <HMAC_SIGNATURE>" \
  -d '{
    "event_id": "evt_123457",
    "event_type": "payment_intent.failed",
    "data": {
      "id": "pi_789013",
      "status": "failed",
      "failure_reason": "insufficient_funds",
      "metadata": {
        "order_id": "order_abc124",
        "product_id": "gems_standard",
        "user_id": "user_456"
      }
    },
    "created_at": "2026-04-11T12:05:00Z"
  }'
```

### 3. Payment Expired

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "X-Signature: <HMAC_SIGNATURE>" \
  -d '{
    "event_id": "evt_123458",
    "event_type": "payment_intent.expired",
    "data": {
      "id": "pi_789014",
      "status": "expired",
      "metadata": {
        "order_id": "order_abc125",
        "product_id": "gems_big",
        "user_id": "user_456"
      }
    },
    "created_at": "2026-04-11T12:10:00Z"
  }'
```

## Signature Generation

### Generate HMAC-SHA256 Signature

```javascript
const crypto = require('crypto');

function generateSignature(payload, secret) {
  return crypto.createHmac('sha256', secret).update(JSON.stringify(payload)).digest('hex');
}

const webhookSecret = process.env.AIRWALLEX_WEBHOOK_SECRET;
const payload = {
  /* webhook payload */
};
const signature = generateSignature(payload, webhookSecret);
```

## Testing Scenarios

### 1. Valid Webhook

- Correct signature
- Valid event type
- Existing order_id
- Expected: Settlement processed successfully

### 2. Invalid Signature

- Wrong signature
- Expected: 401 Unauthorized, no settlement

### 3. Duplicate Webhook

- Send same event_id twice
- Expected: Second request returns already_processed

### 4. Invalid Order

- Non-existent order_id
- Expected: 404 Not Found

### 5. Game Backend Failure

- Simulate grant failure
- Expected: Status → needs_manual_review

## Verification Steps

```bash
# Check order status after webhook
curl -X GET http://localhost:3000/api/v1/admin/transactions \
  -H "Authorization: Bearer <ADMIN_TOKEN>"

# Check settlement logs
npm run mcp:logs

# Verify wallet grant
curl -X GET http://localhost:3000/api/v1/users/wallet \
  -H "Authorization: Bearer <TOKEN>"
```

## Important Notes

- Webhook secret must match `AIRWALLEX_WEBHOOK_SECRET` in .env
- Event IDs must be unique for idempotency testing
- Timestamps should be recent (within 5 minutes)
- Use simulation mode in development: `NODE_ENV=development`

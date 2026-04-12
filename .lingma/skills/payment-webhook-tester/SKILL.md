---
name: payment-webhook-tester
description: Payment webhook testing specialist for Airwallex integration. Simulates webhook events, validates HMAC signatures, verifies settlement flow, and tests idempotency. Use when testing payment webhooks, debugging signature verification, validating settlement logic, or simulating payment provider callbacks.
---

# Payment Webhook Tester

Specialist for testing Airwallex webhook integration in the top-up portal.

## Quick Start

Use this skill when you need to:

- Test webhook signature validation
- Simulate payment success/failure scenarios
- Verify settlement flow and idempotency
- Debug webhook payload parsing
- Test duplicate webhook handling

## Webhook Architecture

### Endpoint

- **URL**: `POST /api/v1/topup/webhook`
- **No auth required** (uses HMAC signature validation instead)
- **Raw body required** for signature verification

### Signature Validation

- Algorithm: HMAC-SHA256
- Secret: `AIRWALLEX_WEBHOOK_SECRET` env var
- Headers checked (in order):
  - `x-airwallex-signature`
  - `x-airwallet-signature`
  - `x-signature`
  - `x-webhook-signature`
- Timestamp headers (optional):
  - `x-airwallex-timestamp`
  - `x-timestamp`
  - `x-webhook-timestamp`

### Signature Format

The service accepts multiple signature formats:

1. Plain signature: `abc123...`
2. Key-value format: `t=1234567890,v1=abc123...`
3. Multiple comma-separated: `v1=abc123...,v2=def456...`

Signature candidates tested:

- `rawBody` alone
- `timestamp.rawBody`
- `timestamp + rawBody`

## Testing Workflows

### 1. Generate Valid Webhook Signature

```javascript
const crypto = require('crypto');

function generateWebhookSignature({ rawBody, secret, timestamp }) {
  const candidates = [rawBody];

  if (timestamp) {
    candidates.push(`${timestamp}.${rawBody}`);
    candidates.push(`${timestamp}${rawBody}`);
  }

  return candidates.map((candidate) =>
    crypto.createHmac('sha256', secret).update(candidate).digest('hex'),
  );
}

// Example usage
const payload = {
  name: 'payment_intent.succeeded',
  data: {
    object: {
      merchant_order_id: 'TOPUP-1234567890-1',
      status: 'succeeded',
      amount: 1000,
      id: 'pi_abc123',
    },
  },
};

const rawBody = JSON.stringify(payload);
const secret = process.env.AIRWALLEX_WEBHOOK_SECRET;
const timestamp = Date.now().toString();

const signatures = generateWebhookSignature({ rawBody, secret, timestamp });
console.log('Valid signatures:', signatures);
```

### 2. Send Test Webhook with curl

```bash
# Success scenario
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: YOUR_GENERATED_SIGNATURE" \
  -H "x-airwallex-timestamp: YOUR_TIMESTAMP" \
  -d '{
    "name": "payment_intent.succeeded",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-1234567890-1",
        "status": "succeeded",
        "amount": 1000,
        "id": "pi_test123"
      }
    }
  }'

# Failed scenario
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: YOUR_GENERATED_SIGNATURE" \
  -d '{
    "name": "payment_intent.failed",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-1234567890-1",
        "status": "failed",
        "amount": 1000
      }
    }
  }'
```

### 3. Test Invalid Signature (Should Return 403)

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: invalid_signature" \
  -d '{"test": "data"}'

# Expected: 403 {"error": "Invalid signature"}
```

### 4. Test Idempotency (Duplicate Webhook)

Send the same webhook twice:

```bash
# First request - should process
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: VALID_SIG" \
  -d '{"name":"payment_intent.succeeded","data":{"object":{"merchant_order_id":"TOPUP-TEST-1","status":"succeeded","amount":1000}}}'

# Second request - should return already_processed
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: VALID_SIG" \
  -d '{"name":"payment_intent.succeeded","data":{"object":{"merchant_order_id":"TOPUP-TEST-1","status":"succeeded","amount":1000}}}'

# Expected second response: 200 {"status":"ok","state":"already_processed"}
```

## Webhook Payload Structure

### Standard Airwallex Event

```json
{
  "name": "payment_intent.succeeded",
  "data": {
    "object": {
      "merchant_order_id": "TOPUP-1234567890-1",
      "status": "succeeded",
      "amount": 1000,
      "currency": "IDR",
      "id": "pi_abc123",
      "metadata": {
        "order_id": "TOPUP-1234567890-1",
        "user_id": "1",
        "product_id": "gems_small"
      }
    }
  },
  "created_at": "2026-04-11T10:00:00Z"
}
```

### Minimal Payload (Also Supported)

```json
{
  "event_type": "payment_intent.succeeded",
  "merchant_order_id": "TOPUP-1234567890-1",
  "status": "SUCCESS",
  "amount": 1000,
  "transaction_id": "tx_xyz789"
}
```

## Status Mapping

The system maps provider statuses to internal states:

| Provider Status        | Internal State | Action                     |
| ---------------------- | -------------- | -------------------------- |
| SUCCEEDED/SUCCESS/PAID | success        | Grant wallet + game items  |
| FAILED                 | failed         | Mark transaction failed    |
| CANCELLED/CANCELED     | cancelled      | Mark transaction cancelled |
| EXPIRED                | expired        | Mark transaction expired   |

## Settlement Flow Verification

After a successful webhook, verify:

1. **Transaction Status**: Check `TopupTransaction.status` changed from `pending` → `paid` → `granting` → `success`
2. **Wallet Balance**: Verify `Wallet.balance` or `Wallet.gems` incremented correctly
3. **Grant Ledger**: Check `GrantLedger` entry created with correct amount
4. **Audit Log**: Verify `AuditLog` entries for TOPUP_PAID, TOPUP_GRANTING, TOPUP_SUCCESS
5. **Game Backend**: If configured, check grant was submitted to game backend

### Database Verification Queries

```sql
-- Check transaction status
SELECT order_id, status, external_ref, metadata
FROM TopupTransactions
WHERE order_id = 'TOPUP-1234567890-1';

-- Check wallet balance
SELECT user_id, balance, gems
FROM Wallets
WHERE user_id = 1;

-- Check grant ledger
SELECT * FROM GrantLedgers
WHERE reference LIKE '%TOPUP-1234567890-1%';

-- Check audit trail
SELECT action, entity_id, changes
FROM AuditLogs
WHERE entity_id = 'TOPUP-1234567890-1'
ORDER BY created_at;
```

## Common Test Scenarios

### Scenario 1: Payment Success with Product Grant

```bash
# 1. Create order first (get order_id)
ORDER_ID=$(curl -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small","payment_method":"card"}' \
  | jq -r '.order_id')

# 2. Generate signature for success webhook
# (Use Node.js script above with actual secret)

# 3. Send success webhook
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d "{
    \"name\": \"payment_intent.succeeded\",
    \"data\": {
      \"object\": {
        \"merchant_order_id\": \"$ORDER_ID\",
        \"status\": \"succeeded\",
        \"amount\": 50000,
        \"id\": \"pi_success_test\"
      }
    }
  }"

# 4. Verify order status
curl http://localhost:3000/api/v1/topup/order/$ORDER_ID \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Scenario 2: Payment Failure

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.failed",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-1234567890-1",
        "status": "failed",
        "amount": 1000
      }
    }
  }'

# Expected: Transaction marked as "failed", no wallet grant
```

### Scenario 3: Expired Payment

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.expired",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-1234567890-1",
        "status": "expired"
      }
    }
  }'

# Expected: Transaction marked as "expired"
```

### Scenario 4: Unsupported Status

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.pending",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-1234567890-1",
        "status": "pending"
      }
    }
  }'

# Expected: 400 {"error": "Unsupported payment status"}
```

## Debugging Checklist

When webhook fails:

- [ ] Verify `AIRWALLEX_WEBHOOK_SECRET` is set in `.env`
- [ ] Check signature generation uses exact same raw body (no whitespace changes)
- [ ] Ensure timestamp format matches (Unix timestamp as string)
- [ ] Verify order exists in database before sending webhook
- [ ] Check logs for signature validation details: `logs/combined.log`
- [ ] Confirm webhook endpoint receives raw body (not parsed JSON)
- [ ] Test with minimal payload first, then add complexity

## Security Notes

- **Never log webhook secrets** or full payloads with sensitive data
- Signature verification uses `crypto.timingSafeEqual` to prevent timing attacks
- Webhook endpoint has no rate limiting (provider responsibility)
- Duplicate webhooks are handled via idempotency checks in settlement service
- All state changes occur within ACID transactions

## Related Files

- Webhook route: `src/routes/topupRoutes.js` (line 133)
- Controller: `src/controllers/topupController.js` (handleWebhook, line 189)
- Signature validation: `src/services/airwallexService.js` (verifyWebhookSignature, line 234)
- Settlement logic: `src/services/topupSettlementService.js` (settleTopup, line 729)
- Environment config: `src/config/env.js` (webhookSecret, line 177)

## Additional Resources

- For complete API contract details, see `WEB_TOPUP_BLUEPRINT_ID.md` in docs/
- For product catalog reference, see `docs/game-source/TOPUP_PRODUCT_LIST.md`
- For settlement flow diagram, check `docs/anomaly-rush-landing-topup-technical-design-2026-04-05.md`

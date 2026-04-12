# Payment Webhook Tester - Quick Reference

## Available Scripts

### 1. Generate Webhook Signature

```bash
node scripts/generate-webhook-signature.js \
  --secret "your_secret" \
  --payload '{"test":"data"}'
```

**Options:**

- `-s, --secret`: Webhook secret (or set AIRWALLEX_WEBHOOK_SECRET in .env)
- `-p, --payload`: JSON payload string
- `-f, --file`: Path to JSON file with payload
- `-t, --timestamp`: Unix timestamp (optional)

**Output:** Valid signatures and cURL example

---

### 2. Run Complete Test Suite

```bash
export JWT_TOKEN="your_jwt_token"
node scripts/test-webhook-flow.js
```

**Tests:**

1. Create order
2. Send success webhook
3. Verify settlement
4. Test idempotency
5. Test invalid signature
6. Test failure scenario

**Options:**

- `-u, --base-url`: API base URL (default: http://localhost:3000)
- `-t, --token`: JWT token (required)
- `-s, --secret`: Webhook secret (or from .env)
- `-p, --product`: Product ID (default: gems_small)

---

### 3. Sample Payload File

Use `scripts/sample-webhook-payload.json` as a template for testing.

---

## Common Commands

### Quick Manual Test

```bash
# 1. Create order
ORDER_ID=$(curl -s -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer $JWT_TOKEN" \
  -d '{"product_id":"gems_small"}' | jq -r '.order_id')

# 2. Generate signature
SIG=$(node scripts/generate-webhook-signature.js \
  -s "$AIRWALLEX_WEBHOOK_SECRET" \
  -p "{\"name\":\"payment_intent.succeeded\",\"data\":{\"object\":{\"merchant_order_id\":\"$ORDER_ID\",\"status\":\"succeeded\",\"amount\":50000}}}" \
  | grep "Header:" | head -1 | awk '{print $3}')

# 3. Send webhook
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-airwallex-signature: $SIG" \
  -d "{\"name\":\"payment_intent.succeeded\",\"data\":{\"object\":{\"merchant_order_id\":\"$ORDER_ID\",\"status\":\"succeeded\",\"amount\":50000}}}"
```

### Check Database State

```bash
sqlite3 database.sqlite <<SQL
SELECT order_id, status,
       json_extract(metadata, '$.payment.state') as payment_state,
       json_extract(metadata, '$.grant.state') as grant_state
FROM TopupTransactions
ORDER BY created_at DESC
LIMIT 5;
SQL
```

### View Audit Logs

```bash
tail -f logs/combined.log | grep -i "webhook\|settlement"
```

---

## Status Codes

| Code | Meaning                               |
| ---- | ------------------------------------- |
| 200  | Webhook accepted                      |
| 400  | Invalid payload or unsupported status |
| 403  | Invalid signature                     |
| 500  | Server error during settlement        |

---

## Response States

| State               | Description                       |
| ------------------- | --------------------------------- |
| success             | Payment processed, wallet granted |
| already_processed   | Duplicate webhook (idempotent)    |
| failed              | Payment failed                    |
| expired             | Payment expired                   |
| cancelled           | Payment cancelled                 |
| needs_manual_review | Grant to game backend failed      |

---

## Environment Variables

```bash
# Required for full testing
export JWT_TOKEN="user_jwt_token"
export AIRWALLEX_WEBHOOK_SECRET="your_webhook_secret"

# Optional
export BASE_URL="http://localhost:3000"
```

---

## File Structure

```
.lingma/skills/payment-webhook-tester/
├── SKILL.md              # Main skill documentation
├── examples.md           # Detailed examples
└── QUICK_REFERENCE.md    # This file

scripts/
├── generate-webhook-signature.js  # Signature generator
├── test-webhook-flow.js           # Automated test suite
└── sample-webhook-payload.json    # Sample payload template
```

---

## Troubleshooting

**Problem:** Signature validation fails

- Check secret matches between .env and script
- Ensure exact same raw body (no whitespace changes)
- Verify timestamp format if used

**Problem:** Order not found

- Create order first via `/api/v1/topup/create-order`
- Verify user has verified game UID
- Check JWT token is valid

**Problem:** Settlement fails

- Check logs: `logs/combined.log`
- Verify database is accessible
- Check game backend configuration (if enabled)

---

## Key Concepts

### Idempotency

Duplicate webhooks are handled safely:

- First webhook: processes settlement
- Subsequent webhooks: returns `already_processed`
- No double-granting of wallet balance

### Signature Validation

Multiple formats supported:

- Plain: `abc123...`
- Timestamped: `t=123,v1=abc123...`
- Multiple: `v1=abc,v2=def`

### Settlement Flow

1. Webhook received → signature validated
2. Transaction marked as `paid`
3. Grant submitted to game backend
4. Wallet balance updated
5. Transaction marked as `success`
6. Audit log entries created

---

## Related Documentation

- Main skill: `.lingma/skills/payment-webhook-tester/SKILL.md`
- Examples: `.lingma/skills/payment-webhook-tester/examples.md`
- API contract: `docs/WEB_TOPUP_BLUEPRINT_ID.md`
- Product catalog: `docs/game-source/TOPUP_PRODUCT_LIST.md`

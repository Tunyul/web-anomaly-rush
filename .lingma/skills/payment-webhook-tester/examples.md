# Payment Webhook Tester - Examples

## Quick Examples

### Example 1: Generate Signature for Sample Payload

```bash
# Using the sample payload file
node scripts/generate-webhook-signature.js \
  --secret "my_test_secret" \
  --file scripts/sample-webhook-payload.json

# Output will show all valid signature variants and a cURL example
```

### Example 2: Test Complete Flow with Script

```bash
# Set environment variables
export JWT_TOKEN="your_jwt_token_here"
export AIRWALLEX_WEBHOOK_SECRET="your_webhook_secret"

# Run automated test suite
node scripts/test-webhook-flow.js \
  --base-url http://localhost:3000 \
  --product gems_small
```

### Example 3: Manual Webhook Testing

```bash
# Step 1: Create an order
ORDER_RESPONSE=$(curl -s -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer $JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small","payment_method":"card"}')

ORDER_ID=$(echo $ORDER_RESPONSE | jq -r '.order_id')
echo "Created order: $ORDER_ID"

# Step 2: Generate signature
SIG=$(node scripts/generate-webhook-signature.js \
  --secret "$AIRWALLEX_WEBHOOK_SECRET" \
  --payload "{\"name\":\"payment_intent.succeeded\",\"data\":{\"object\":{\"merchant_order_id\":\"$ORDER_ID\",\"status\":\"succeeded\",\"amount\":50000}}}" \
  | grep "Header:" | head -1 | awk '{print $3}')

# Step 3: Send webhook
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: $SIG" \
  -d "{\"name\":\"payment_intent.succeeded\",\"data\":{\"object\":{\"merchant_order_id\":\"$ORDER_ID\",\"status\":\"succeeded\",\"amount\":50000}}}"

# Step 4: Check order status
curl http://localhost:3000/api/v1/topup/order/$ORDER_ID \
  -H "Authorization: Bearer $JWT_TOKEN" | jq .
```

## Scenario-Based Examples

### Scenario A: Testing Product Bundle Grant

Test a bundle product that grants both coins and gems:

```bash
# Create order for starter_bundle
curl -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer $JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"starter_bundle","payment_method":"card"}'

# Send success webhook
# (generate signature first, then send)
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.succeeded",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-...",
        "status": "succeeded",
        "amount": 99000
      }
    }
  }'

# Verify grant breakdown in order details
curl http://localhost:3000/api/v1/topup/order/TOPUP-... \
  -H "Authorization: Bearer $JWT_TOKEN" | jq '.grant_breakdown'
```

Expected output:

```json
{
  "coins": 500,
  "gems": 100,
  "powerups": {},
  "summary": "Starter Bundle"
}
```

### Scenario B: Testing Expired Payment

```bash
# Create order
ORDER_ID="TOPUP-TEST-EXPIRED"

# Send expired webhook
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.expired",
    "data": {
      "object": {
        "merchant_order_id": "'$ORDER_ID'",
        "status": "expired"
      }
    }
  }'

# Expected response: {"status":"ok","state":"expired"}
# Transaction should be marked as expired, no wallet grant
```

### Scenario C: Testing Cancelled Payment

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.cancelled",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-TEST-CANCELLED",
        "status": "cancelled"
      }
    }
  }'

# Expected response: {"status":"ok","state":"cancelled"}
```

### Scenario D: Testing Unsupported Status

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "x-airwallex-signature: GENERATED_SIG" \
  -d '{
    "name": "payment_intent.pending",
    "data": {
      "object": {
        "merchant_order_id": "TOPUP-TEST-PENDING",
        "status": "pending"
      }
    }
  }'

# Expected response: 400 {"error": "Unsupported payment status"}
```

## Advanced Testing

### Testing with Timestamp Variations

The signature validator accepts multiple timestamp formats:

```bash
# Format 1: Plain signature (no timestamp)
SIGNATURE=$(node -e "
const crypto = require('crypto');
const body = JSON.stringify({test:'data'});
console.log(crypto.createHmac('sha256', 'SECRET').update(body).digest('hex'));
")

curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-airwallex-signature: $SIGNATURE" \
  -d '{"test":"data"}'

# Format 2: Dotted format (timestamp.body)
TIMESTAMP=$(date +%s)
SIGNATURE=$(node -e "
const crypto = require('crypto');
const body = JSON.stringify({test:'data'});
console.log(crypto.createHmac('sha256', 'SECRET').update('$TIMESTAMP.' + body).digest('hex'));
")

curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-airwallex-signature: $SIGNATURE" \
  -H "x-airwallex-timestamp: $TIMESTAMP" \
  -d '{"test":"data"}'

# Format 3: Concatenated format (timestamp + body)
SIGNATURE=$(node -e "
const crypto = require('crypto');
const body = JSON.stringify({test:'data'});
console.log(crypto.createHmac('sha256', 'SECRET').update('$TIMESTAMP' + body).digest('hex'));
")

curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-airwallex-signature: $SIGNATURE" \
  -H "x-airwallex-timestamp: $TIMESTAMP" \
  -d '{"test":"data"}'
```

All three should succeed.

### Testing Multiple Signature Headers

The system checks multiple header names:

```bash
# Try alternative header name
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-signature: VALID_SIGNATURE" \
  -d '{"test":"data"}'

# Try another alternative
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-webhook-signature: VALID_SIGNATURE" \
  -d '{"test":"data"}'
```

### Testing Key-Value Signature Format

Some providers use key-value format like Stripe:

```bash
# Generate signature
SIGNATURE="v1=abc123...,v2=def456..."

curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "x-airwallex-signature: $SIGNATURE" \
  -d '{"test":"data"}'
```

The system will extract values after `=` and validate them.

## Database Verification Examples

After sending webhooks, verify the database state:

### Check Transaction Status

```sql
-- Connect to SQLite database
sqlite3 database.sqlite

-- View recent transactions
SELECT
  order_id,
  status,
  amount,
  currency,
  external_ref,
  game_uid,
  created_at,
  updated_at
FROM TopupTransactions
ORDER BY created_at DESC
LIMIT 5;

-- View specific transaction with metadata
SELECT
  order_id,
  status,
  json_extract(metadata, '$.payment.state') as payment_state,
  json_extract(metadata, '$.grant.state') as grant_state,
  json_extract(metadata, '$.product_id') as product_id
FROM TopupTransactions
WHERE order_id = 'TOPUP-YOUR-ORDER-ID';
```

### Check Wallet Balance Changes

```sql
-- View wallet before and after
SELECT
  user_id,
  balance as coins_balance,
  gems as gems_balance,
  updated_at
FROM Wallets
WHERE user_id = 1;
```

### Check Grant Ledger Entries

```sql
-- View all grant entries for a transaction
SELECT
  gl.id,
  gl.transaction_id,
  gl.amount,
  gl.type,
  gl.reference,
  gl.description,
  gl.created_at
FROM GrantLedgers gl
JOIN TopupTransactions t ON gl.transaction_id = t.id
WHERE t.order_id = 'TOPUP-YOUR-ORDER-ID';
```

### Check Audit Trail

```sql
-- View complete audit trail for an order
SELECT
  action,
  entity_type,
  entity_id,
  changes,
  ip_address,
  created_at
FROM AuditLogs
WHERE entity_id = 'TOPUP-YOUR-ORDER-ID'
ORDER BY created_at;

-- Expected actions in successful flow:
-- 1. TOPUP_INIT (order creation)
-- 2. TOPUP_PAID (webhook received)
-- 3. TOPUP_GRANTING (grant submitted)
-- 4. TOPUP_SUCCESS (grant acknowledged)
```

## Troubleshooting Examples

### Problem: Signature Validation Fails

```bash
# Debug: Check if secret matches
echo "Secret from env:"
grep AIRWALLEX_WEBHOOK_SECRET .env

# Debug: Generate signature with verbose output
node scripts/generate-webhook-signature.js \
  --secret "test_secret" \
  --payload '{"test":"data"}'

# Debug: Check raw body matches exactly
# Common issue: whitespace or formatting differences
echo '{"test":"data"}' | od -c  # Check exact bytes
```

### Problem: Order Not Found

```bash
# Check if order exists
sqlite3 database.sqlite "SELECT order_id, status FROM TopupTransactions WHERE order_id = 'TOPUP-TEST';"

# If not found, create new order first
curl -X POST http://localhost:3000/api/v1/topup/create-order \
  -H "Authorization: Bearer $JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"product_id":"gems_small"}'
```

### Problem: Settlement Fails

```bash
# Check logs for errors
tail -f logs/combined.log | grep -i "webhook\|settlement\|grant"

# Check if game backend is configured
grep GAME_BACKEND_URL .env

# If game backend not available, check manual review status
sqlite3 database.sqlite "SELECT order_id, status, json_extract(metadata, '$.grant.state') FROM TopupTransactions WHERE status = 'needs_manual_review';"
```

## Performance Testing

### Rapid Duplicate Webhooks

Test idempotency under load:

```bash
ORDER_ID="TOPUP-RAPID-TEST"

# Send 10 webhooks rapidly
for i in {1..10}; do
  curl -s -X POST http://localhost:3000/api/v1/topup/webhook \
    -H "Content-Type: application/json" \
    -H "x-airwallex-signature: VALID_SIG" \
    -d "{\"name\":\"payment_intent.succeeded\",\"data\":{\"object\":{\"merchant_order_id\":\"$ORDER_ID\",\"status\":\"succeeded\"}}}" &
done

wait

# Check result - should be processed once, rest already_processed
sqlite3 database.sqlite "SELECT count(*) FROM GrantLedgers WHERE reference LIKE '%$ORDER_ID%';"
# Expected: 1 (only one grant entry despite 10 webhooks)
```

## Integration with CI/CD

Example GitHub Actions workflow step:

```yaml
- name: Test Webhook Integration
  env:
    JWT_TOKEN: ${{ secrets.TEST_JWT_TOKEN }}
    AIRWALLEX_WEBHOOK_SECRET: test_secret
  run: |
    npm run dev &
    sleep 5  # Wait for server to start

    node scripts/test-webhook-flow.js \
      --base-url http://localhost:3000 \
      --product gems_small

    pkill -f "npm run dev"
```

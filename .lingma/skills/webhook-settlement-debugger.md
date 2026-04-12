---
name: webhook-settlement-debugger
description: Debugs webhook settlement issues including signature verification failures, idempotency conflicts, duplicate credits, and transaction state inconsistencies. Use when webhooks fail, double-credits occur, or settlement logic breaks.
tools: Read, Grep, Bash
---

# Webhook Settlement Debugger

Specialist untuk debugging masalah webhook settlement di Anomaly Rush top-up portal.

## Common Issues

### 1. Signature Verification Failed

**Symptom**: Webhook rejected dengan error "Invalid signature"  
**Root Cause**:

- Wrong `WEBHOOK_SIGNATURE_SECRET` in environment
- Payload modified before verification
- Timestamp validation too strict

**Debug Steps**:

```bash
# Check env variable
grep WEBHOOK_SIGNATURE_SECRET .env

# Verify signature generation
node scripts/generate-webhook-signature.js --payload sample-webhook-payload.json

# Check service logs
tail -f logs/error.log | grep -i "signature\|webhook"
```

**Fix**:

```javascript
// src/services/airwallexService.js
const verifySignature = (payload, signature, timestamp) => {
  const secret = process.env.WEBHOOK_SIGNATURE_SECRET;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${timestamp}.${JSON.stringify(payload)}`)
    .digest('hex');

  // Timing-safe comparison
  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
};
```

### 2. Duplicate Credit (Double-Grant)

**Symptom**: User mendapat grant 2x untuk 1 pembayaran  
**Root Cause**:

- Idempotency check missing atau broken
- Unique constraint tidak ada di database
- Race condition pada concurrent webhooks

**Debug Steps**:

```sql
-- Check for duplicate grants
SELECT transaction_id, COUNT(*) as grant_count
FROM grant_ledger
GROUP BY transaction_id
HAVING COUNT(*) > 1;

-- Check transaction history
SELECT * FROM topup_transactions
WHERE external_order_id = 'ORDER_123'
ORDER BY created_at DESC;

-- Check audit logs
SELECT * FROM audit_logs
WHERE object_type = 'grant'
  AND object_id LIKE '%ORDER_123%'
ORDER BY created_at DESC;
```

**Fix**:

```javascript
// src/services/topupSettlementService.js
async function settleTransaction(orderId, paymentStatus) {
  const transaction = await TopupTransaction.findOne({
    where: { id: orderId },
    lock: Transaction.LOCK.UPDATE, // Row-level lock
  });

  // Layer 1: Early exit check
  if (transaction.settlement_status === 'completed') {
    logger.warn(`Transaction ${orderId} already settled`);
    return { status: 'already_processed' };
  }

  // Layer 2: Database unique constraint
  try {
    await GrantLedger.create({
      transaction_id: orderId,
      grant_key: `grant:web:${orderId}`,
      coins_delta: grantAmount.coins,
      gems_delta: grantAmount.gems,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      logger.warn(`Duplicate grant attempt for ${orderId}`);
      return { status: 'already_processed' };
    }
    throw error;
  }

  // Layer 3: Atomic wallet update in transaction
  await sequelize.transaction(async (t) => {
    await Wallet.increment(
      { coins: grantAmount.coins, gems: grantAmount.gems },
      { where: { user_id: transaction.user_id }, transaction: t },
    );

    await AuditLog.create(
      {
        actor_type: 'system',
        action: 'grant_applied',
        object_type: 'wallet',
        object_id: transaction.user_id,
        payload_json: { order_id: orderId, ...grantAmount },
      },
      { transaction: t },
    );
  });

  // Update transaction status
  await transaction.update({
    settlement_status: 'completed',
    settled_at: new Date(),
  });

  return { status: 'success' };
}
```

### 3. Webhook Not Received

**Symptom**: Payment sukses tapi order status tetap "pending"  
**Root Cause**:

- Webhook URL salah konfigurasi
- Firewall/blocking incoming requests
- Airwallex belum configure webhook endpoint

**Debug Steps**:

```bash
# Check webhook endpoint is accessible
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -d @scripts/sample-webhook-payload.json

# Check server logs
tail -f logs/combined.log | grep webhook

# Test with signature
node scripts/test-webhook-flow.js --order-id ORDER_123
```

**Fix**:

```javascript
// src/routes/topupRoutes.js
router.post('/webhook', async (req, res) => {
  try {
    const { body, headers } = req;

    // Extract signature headers
    const signature = headers['x-airwallex-signature'];
    const timestamp = headers['x-airwallex-timestamp'];

    // Verify signature BEFORE processing
    const isValid = await airwallexService.verifySignature(body, signature, timestamp);

    if (!isValid) {
      logger.error('Invalid webhook signature');
      return res.status(401).json({ error: 'Invalid signature' });
    }

    // Process settlement
    const result = await settlementService.settleTransaction(body.order_id, body.status);

    res.json(result);
  } catch (error) {
    logger.error('Webhook processing failed', { error: error.message });
    res.status(500).json({ error: 'Internal server error' });
  }
});
```

### 4. Grant Amount Mismatch

**Symptom**: User mendapat grant amount berbeda dari yang diharapkan  
**Root Cause**:

- Product catalog mapping salah
- Bonus calculation error
- Currency conversion issue

**Debug Steps**:

```javascript
// Check product definition
const product = require('./src/utils/products.js');
console.log(product.find((p) => p.id === 'gems_standard'));

// Check SKU mapper
const mapper = require('./src/utils/skuMapper.js');
console.log(mapper.SKU_MAP['gems_standard']);

// Check catalog policy
const policy = require('./src/utils/catalogPolicy.js');
console.log(policy.getGrantDetails('gems_standard'));
```

**Fix**:

```javascript
// src/utils/catalogPolicy.js
function getGrantDetails(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  const skuMapping = SKU_MAP[productId];

  if (!product || !skuMapping) {
    throw new Error(`Product ${productId} not found`);
  }

  // Calculate total grant
  const baseAmount = skuMapping.baseAmount;
  const baseBonus = skuMapping.baseBonus || 0;
  const firstTimeBonus = skuMapping.firstTimeBonus || 0;

  return {
    base: baseAmount,
    bonus: baseBonus,
    first_time_bonus: firstTimeBonus,
    total: baseAmount + baseBonus, // firstTimeBonus handled separately
  };
}
```

## Diagnostic Commands

### Check Recent Webhooks

```bash
# Last 50 webhook attempts
grep "webhook" logs/combined.log | tail -50

# Failed webhooks only
grep "webhook.*fail\|webhook.*error" logs/error.log | tail -20
```

### Check Settlement Status

```sql
-- Pending settlements
SELECT id, external_order_id, status, settlement_status, created_at
FROM topup_transactions
WHERE settlement_status = 'pending'
ORDER BY created_at DESC
LIMIT 20;

-- Failed settlements
SELECT id, external_order_id, status, settlement_status, error_message
FROM topup_transactions
WHERE settlement_status = 'failed'
ORDER BY created_at DESC
LIMIT 20;
```

### Check Grant Ledger

```sql
-- Recent grants
SELECT gl.*, tt.external_order_id, tt.status as txn_status
FROM grant_ledger gl
JOIN topup_transactions tt ON gl.transaction_id = tt.id
ORDER BY gl.applied_at DESC
LIMIT 20;

-- Grants without matching transaction
SELECT gl.*
FROM grant_ledger gl
LEFT JOIN topup_transactions tt ON gl.transaction_id = tt.id
WHERE tt.id IS NULL;
```

## Testing Webhook Flow

### Generate Test Payload

```bash
node scripts/generate-webhook-signature.js \
  --order-id TEST_ORDER_123 \
  --status SUCCESS \
  --amount 45000 \
  --product-id gems_standard
```

### Send Test Webhook

```bash
curl -X POST http://localhost:3000/api/v1/topup/webhook \
  -H "Content-Type: application/json" \
  -H "X-Airwallex-Signature: GENERATED_SIGNATURE" \
  -H "X-Airwallex-Timestamp: CURRENT_TIMESTAMP" \
  -d '{
    "order_id": "TEST_ORDER_123",
    "status": "SUCCESS",
    "amount": 45000,
    "currency": "IDR",
    "product_id": "gems_standard"
  }'
```

### Verify Result

```bash
# Check order status
curl http://localhost:3000/api/v1/topup/order/TEST_ORDER_123

# Check user balance
curl http://localhost:3000/api/v1/wallet/balance \
  -H "Authorization: Bearer USER_TOKEN"
```

## Emergency Procedures

### If Double-Credit Detected

1. **Freeze Account**: Suspend user temporarily
2. **Audit Grants**: Query all grants for affected orders
3. **Reverse Incorrect Grants**: Create compensating negative grant
4. **Root Cause Analysis**: Check idempotency logic
5. **Deploy Fix**: Patch settlement service
6. **Monitor**: Watch for recurrence

```sql
-- Reverse incorrect grant
INSERT INTO grant_ledger (
  transaction_id,
  grant_key,
  coins_delta,
  gems_delta,
  applied_at
) VALUES (
  'ORIGINAL_ORDER_ID',
  'reversal:ORDER_ID:TIMESTAMP',
  -INCORRECT_COINS,
  -INCORRECT_GEMS,
  NOW()
);

-- Log the reversal
INSERT INTO audit_logs (
  actor_type,
  action,
  object_type,
  object_id,
  payload_json
) VALUES (
  'admin',
  'grant_reversed',
  'wallet',
  'USER_ID',
  '{"reason": "double_credit_fix", "original_order": "ORDER_ID"}'
);
```

### If Webhook Endpoint Down

1. **Check Server Status**: `pm2 status` atau `docker ps`
2. **Restart Service**: `npm run dev` atau `pm2 restart all`
3. **Verify Route**: Test endpoint accessibility
4. **Check Logs**: Review error logs for crashes
5. **Notify Provider**: Contact Airwallex support if extended outage

## Prevention Checklist

✅ **Idempotency Multi-Layer**:

- Early exit check before critical section
- Database unique constraint on `grant_ledger.transaction_id`
- Transaction rollback on conflict

✅ **Signature Verification**:

- HMAC-SHA256 with timing-safe comparison
- Timestamp validation (reject old webhooks)
- Secret rotation capability

✅ **Row Locking**:

- `SELECT ... FOR UPDATE` on transactions during settlement
- Prevent race conditions on concurrent webhooks

✅ **Audit Trail**:

- Every grant logged to `audit_logs`
- Settlement status transitions tracked
- Error details captured for debugging

✅ **Monitoring & Alerts**:

- Alert on settlement failure rate > 5%
- Alert on duplicate grant detection
- Dashboard for webhook latency

## Files Reference

- Webhook route: `src/routes/topupRoutes.js`
- Settlement service: `src/services/topupSettlementService.js`
- Airwallex service: `src/services/airwallexService.js`
- Grant ledger model: `src/models/GrantLedger.js`
- Transaction model: `src/models/TopupTransaction.js`
- Test script: `scripts/test-webhook-flow.js`
- Signature generator: `scripts/generate-webhook-signature.js`
- Sample payload: `scripts/sample-webhook-payload.json`

---

**Goal**: Webhook settlement works reliably with zero double-credits, proper signature verification, and complete audit trail.

# Web Top-up API Contract

**Version**: 1.0  
**Date**: 2026-04-12  
**Purpose**: API contract between Web Top-up Server (Node.js) and Game Backend for Anomaly Rush.

---

## Architecture Note

Anomaly Rush currently uses local save (`user://save.cfg`). For web top-up integration, the Node.js server acts as the bridge that validates UIDs and triggers item grants via a secure internal API or direct database access if using a shared backend.

---

## 1. UID Verification Endpoint

### Method & URL

`POST /api/v1/game/verify_uid`

### Purpose

Validate that a UID exists in the game database before allowing purchase.

### Request Body

```json
{
  "uid": "player_12345",
  "challenge_code": "random_string_for_verification"
}
```

### Response - Success (200 OK)

```json
{
  "is_valid": true,
  "player_name": "AnomalyChaser99",
  "account_status": "active",
  "level": 15
}
```

---

## 2. Item Granting Endpoint (Post-Payment Settlement)

### Method & URL

`POST /api/v1/game/grant_item`

### Purpose

Add purchased items to player account after payment webhook is verified.

### Request Body

```json
{
  "uid": "player_12345",
  "product_id": "gems_small",
  "transaction_id": "trx_airwallex_882910"
}
```

### Response - Success (200 OK)

```json
{
  "status": "success",
  "already_processed": false,
  "new_balance": {
    "gems": 100,
    "coins": 500
  }
}
```

### Idempotency Rule

If the same `transaction_id` is sent twice:

- The system must return `status: "success"` but set `already_processed: true`.
- **Do not** grant items again. This prevents double-spending from webhook retries.

---

## 3. Security Best Practices

1. **API Key Management**: All requests to `/api/v1/game/*` must include `X-API-Key` header.
2. **Rate Limiting**: Max 10 verification requests per minute per IP.
3. **Input Validation**:
   - UID: `^[a-zA-Z0-9_]{6,20}$`
   - Transaction ID: Must be unique and alphanumeric.

---

## 4. Webhook Integration Flow

1. Airwallex sends webhook to `POST /api/v1/topup/webhook`.
2. Web Server verifies HMAC signature.
3. Web Server calls `grant_item` endpoint.
4. Web Server logs the audit trail in `AuditLog` table.

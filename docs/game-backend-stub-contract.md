# Game Backend Stub Contract

Dokumen ini menjadi source of truth sementara untuk foundation `web login + UID challenge verification`.

Scope saat ini belum menghubungkan web ke game backend nyata. Sebagai gantinya, repo memakai stub contract internal yang akan diganti adapter real di task berikutnya.

Dokumen ini diselaraskan dengan keputusan boundary API T01 pada `25 Mar 2026` di [docs/t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md](./t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md).

## Tujuan

Stub ini dipakai untuk:

- mengunci bentuk interface web-side
- memaksa flow top-up hanya ke `game UID` yang verified
- menghindari implementasi top-up lama yang langsung menarget wallet akun web
- memberi data minimum untuk dashboard dan top-up page tanpa menunggu adapter real

## Interface Stub

### `startUidVerification({ userId, gameUid })`

Menghasilkan payload challenge untuk user yang baru menautkan `game UID`.

Respons:

```json
{
  "game_uid": "AR123456",
  "challenge_token": "stub_xxxxxxxxxxxxxxxxxxxxxxxx",
  "challenge_code": "AR-12AB34",
  "instructions": "Stub challenge aktif. Simpan kode challenge ini lalu konfirmasi verifikasi dari portal.",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  }
}
```

### `confirmUidVerification({ userId, gameUid, challengeToken })`

Memverifikasi challenge milik user yang sedang login.

Aturan:

- token harus cocok dengan `userId` dan `gameUid`
- token user lain tidak boleh bisa dipakai
- kalau sukses, web menandai `game_uid_verified=true`

Respons:

```json
{
  "verified_at": "2026-03-15T10:00:00.000Z",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  }
}
```

### `getPlayerSummary({ gameUid })`

Menghasilkan ringkasan pemain deterministik untuk UI minimal selama fase stub.

Field minimum:

- `player_name`
- `game_uid`
- `region`
- `level`

### `submitGrant({ orderId, gameUid, grantType, grantAmount, productId, currency, paymentProvider, providerReference })`

Mengirim grant request server-to-server ke target `game UID` yang tersimpan pada transaksi.

Aturan:

- request harus memakai `orderId` sebagai kunci idempotency grant
- browser tidak boleh memanggil interface ini secara langsung
- `gameUid` harus sudah dinormalisasi di sisi web backend
- stub bisa mengembalikan `success` atau `needs_manual_review`

Respons sukses minimum:

```json
{
  "grant_id": "grant_123",
  "state": "success",
  "granted_at": "2026-03-15T10:02:00.000Z",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  },
  "receipt": {
    "order_id": "TOPUP-1710000000000-1",
    "game_uid": "AR123456",
    "product_id": "diamond_550",
    "engine_sku": "engine_pack_field",
    "grant_type": "gems",
    "grant_amount": 600,
    "currency": "IDR",
    "payment_provider": "airwallex",
    "provider_reference": "awx_ref_123"
  }
}
```

Respons manual review minimum:

```json
{
  "grant_id": "grant_123",
  "state": "needs_manual_review",
  "reason": "stub_manual_review_rule",
  "player_summary": {
    "player_name": "Ranger-ABCD",
    "game_uid": "AR123456",
    "region": "SEA",
    "level": 27
  }
}
```

### Grant acknowledgment

Untuk adapter real nanti, acknowledgment minimum yang dibutuhkan web adalah:

```json
{
  "grant_id": "grant_123",
  "order_id": "TOPUP-1710000000000-1",
  "state": "success",
  "granted_at": "2026-03-15T10:02:00.000Z"
}
```

## Kontrak Target Berikutnya

Saat adapter real dibuat, game backend minimal harus menyediakan:

- verify `game UID`
- get player summary
- grant gem/item/currency
- get grant result / acknowledgment
- simpan external grant identifier yang stabil untuk retry dan reconciliation

## Source Of Truth

- akun web: website backend
- validitas `game UID`: stub adapter sekarang, game backend nyata nanti
- status pembayaran: Airwallex
- target akun transaksi: `game_uid` yang tersimpan di transaksi
- wallet web lokal saat ini hanya mirror sementara untuk flow stub, bukan source of truth grant production

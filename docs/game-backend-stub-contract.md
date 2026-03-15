# Game Backend Stub Contract

Dokumen ini menjadi source of truth sementara untuk foundation `web login + UID challenge verification`.

Scope saat ini belum menghubungkan web ke game backend nyata. Sebagai gantinya, repo memakai stub contract internal yang akan diganti adapter real di task berikutnya.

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

## Kontrak Target Berikutnya

Saat adapter real dibuat, game backend minimal harus menyediakan:

- verify `game UID`
- get player summary
- grant gem/item/currency
- get grant result / acknowledgment

## Source Of Truth

- akun web: website backend
- validitas `game UID`: stub adapter sekarang, game backend nyata nanti
- status pembayaran: Airwallex
- target akun transaksi: `game_uid` yang tersimpan di transaksi

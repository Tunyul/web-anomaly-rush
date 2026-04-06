---
name: 'webhook-settlement-debugger'
description: 'Mendiagnosis dan memperbaiki alur webhook Airwallex + settlement topup. Invoke saat ada double-credit, signature failure, status transaksi nyangkut, atau mismatch order/amount.'
---

# Webhook Settlement Debugger

## Tujuan

- Menjamin settlement deterministik, idempotent, dan aman terhadap replay.
- Memisahkan masalah: signature/rawBody, parsing payload, mapping order, state machine settlement, ledger grant.

## Titik edit utama

- Webhook route: src/routes/topupRoutes.js.
- Webhook controller: src/controllers/topupController.js (verifikasi signature, ekstraksi data, panggil settle).
- Airwallex: src/services/airwallexService.js (signature verify, extractWebhookData, create intent/mock).
- Settlement: src/services/topupSettlementService.js (state transitions, idempotensi, grant wallet, audit).
- Idempotensi DB: src/models/GrantLedger.js + constraint unik transaction_id.

## Prosedur diagnosis (urutan wajib)

- Validasi layer transport:
  - Pastikan webhook memakai rawBody untuk signature verify (middleware JSON verify khusus path webhook).
  - Pastikan header signature yang dipakai sesuai dengan service verifikasi.
- Validasi parsing & mapping:
  - Pastikan extractWebhookData menghasilkan orderId/transactionId/amount/currency yang konsisten.
  - Pastikan orderId memetakan tepat ke topup_transactions.
- Validasi idempotensi:
  - Pastikan settleTopup mengembalikan status already_processed untuk replay event.
  - Pastikan ledger unik mencegah double grant walau ada race.
- Validasi state machine:
  - Pastikan transisi status transaksi hanya maju dan punya guard.
  - Pastikan audit log dibuat untuk event penting dan error.

## Checklist kualitas

- Replay webhook tidak mengubah saldo setelah settlement pertama.
- Signature failure menghasilkan respons aman tanpa mengungkap secret/expected signature.
- Semua perubahan settlement ditutup dengan test untuk: event pertama, replay, dan mismatch amount/currency.

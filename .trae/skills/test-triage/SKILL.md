---
name: 'test-triage'
description: 'Menjalankan dan mendiagnosis kegagalan unit test (node:test) dan E2E (Playwright). Invoke saat test gagal, sebelum merge, atau setelah perubahan API/DB/webhook.'
---

# Test Triage

## Tujuan

- Mengubah output test menjadi penyebab tunggal (single root cause) dan perbaikan minimal.
- Menjaga test sebagai spesifikasi perilaku, bukan sekadar coverage.

## Lokasi test

- Unit/API: test/\*.test.js.
- Migrasi/env/monitoring/catalog: test/\*.
- E2E: e2e/\*.spec.js + playwright.config.js.

## Prosedur triage

- Klasifikasikan kegagalan:
  - Deterministik (logic/contract) vs flakey (timing/dependency/port).
  - Unit/API vs E2E.
- Minimalkan reproduksi:
  - Jalankan subset test yang gagal saja.
  - Matikan noise (logging berlebihan) dan fokus pada assertion pertama yang gagal.
- Petakan ke lapisan:
  - HTTP contract mismatch: routes/controller/OpenAPI/validation.
  - DB mismatch: migrasi/model/seed/transaction boundaries.
  - Webhook: rawBody/signature/extractWebhookData/settlement.
- Perbaiki:
  - Utamakan perbaikan implementasi; ubah test hanya jika kontrak resmi berubah.
  - Tambah satu assertion yang mencegah regression untuk root cause.

## Checklist kualitas

- Test baru punya nama yang menjelaskan perilaku, bukan implementasi.
- E2E memakai selektor stabil dan tidak bergantung pada timing rapuh.
- Untuk isu flakey: perbaiki kondisi readiness, bukan menaikkan timeout tanpa alasan.

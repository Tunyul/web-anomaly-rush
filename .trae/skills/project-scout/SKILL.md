---
name: 'project-scout'
description: 'Memetakan arsitektur repo dan menemukan file relevan. Invoke saat butuh orientasi, tracing alur request, atau menentukan titik edit/tes.'
---

# Project Scout

## Tujuan

- Menghasilkan peta mental repo: entry point, lapisan (routes/controllers/services/models), dan alur data.
- Mengurangi pencarian acak; setiap perubahan selalu punya “lokasi paling tepat”.

## Output yang harus dihasilkan

- Daftar file yang relevan (maks 8) untuk target yang diminta.
- Alur eksekusi ringkas: request → middleware → route → controller → service → model/DB → response.
- Risiko utama perubahan (auth, idempotensi, migrasi, backward-compat).

## Peta cepat repo ini

- Runtime: src/server.js (bootstrap), src/app.js (Express + routing + error handling).
- Observability: src/instrument.js + src/config/monitoring.js + src/config/tracing.js.
- API v1: src/routes/_ → src/controllers/_ → src/services/\*.
- DB: src/config/database.js, src/models/_, src/db/migrator.js, src/db/migrations/_.
- Webhook/topup: src/routes/topupRoutes.js, src/controllers/topupController.js, src/services/airwallexService.js, src/services/topupSettlementService.js.
- Tests: test/_.test.js (node:test), e2e/_.spec.js (Playwright).

## Prosedur kerja

- Tentukan artefak yang berubah: endpoint, state machine settlement, schema DB, atau UI/page.
- Mulai dari entry point yang benar:
  - Perubahan request/response HTTP: src/app.js + src/routes.
  - Perubahan auth: src/middleware/auth.js + authController + token/cookie config.
  - Perubahan settlement: topupController → airwallexService → topupSettlementService → models.
  - Perubahan DB: migrasi Umzug + models + seed + readiness.
- Cari konsistensi lintas lapisan:
  - Validasi input (middleware/validation) selaras dengan OpenAPI (src/config/openapi.js).
  - Error handling tidak membocorkan detail sensitif.
  - Idempotensi ada di layer service, bukan controller.

## Checklist kualitas

- Satu sumber kebenaran untuk alur bisnis (service), controller hanya orkestrasi.
- Perubahan endpoint selalu diikuti update OpenAPI + minimal 1 test.
- Perubahan DB selalu diikuti migrasi + penyesuaian model + readiness check bila perlu.

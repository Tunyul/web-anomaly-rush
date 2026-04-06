---
name: 'api-change-runner'
description: 'Mengubah/menambah endpoint API dengan aman. Invoke saat edit routes/controllers/services, OpenAPI, validasi, atau kontrak request/response.'
---

# API Change Runner

## Tujuan

- Mengimplementasikan perubahan API tanpa merusak kontrak, auth, dan error semantics.
- Menjaga keselarasan: route → controller → service → OpenAPI → tests.

## Titik edit utama

- Routing: src/routes/\*.js (mounting di src/app.js).
- Controller: src/controllers/\*.js (parsing input, auth context, memanggil service).
- Service: src/services/\*.js (logika bisnis, transaksi DB, idempotensi).
- Validasi: src/middleware/validation.js + express-validator rules per route.
- Kontrak: src/config/openapi.js.
- Error: src/middleware/errorHandler.js (jaga respons aman dan konsisten).

## Prosedur kerja (urutan wajib)

- Definisikan kontrak:
  - Path, method, auth requirement, request body/query/params, response shape, error codes.
- Implementasi route:
  - Pasang middleware auth/requireAdmin sesuai kebutuhan.
  - Pasang validasi input sebelum controller.
- Implementasi controller:
  - Normalisasi input (trim, type coercion minimal).
  - Satu call utama ke service; hindari logika bisnis di controller.
  - Return status code deterministik.
- Implementasi service:
  - Idempotensi dan transaksi DB di sini bila menyentuh uang/wallet/ledger.
  - Audit log untuk aksi sensitif (admin, perubahan saldo, toggle user).
- Update OpenAPI:
  - Pastikan schema request/response dan contoh selaras dengan implementasi.
- Update tests:
  - Tambah/ubah test di test/\*.test.js untuk kasus sukses + 1 kasus gagal paling penting.

## Checklist kualitas

- Tidak ada perubahan kontrak tanpa update OpenAPI.
- Semua endpoint yang butuh auth memakai middleware auth dan tidak mengandalkan client.
- Error response tidak membeberkan stack trace atau detail internal.
- Untuk operasi uang/wallet: idempotensi + ledger uniqueness + transaksi DB.

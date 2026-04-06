---
name: 'db-migration-runner'
description: 'Mengelola perubahan schema DB dengan Umzug+Sequelize. Invoke saat menambah kolom/tabel/index, mengubah relasi, atau memperbaiki migrasi/seed/readiness.'
---

# DB Migration Runner

## Tujuan

- Mengubah schema tanpa merusak data dan tanpa drift antara migrasi, model, dan readiness.
- Memastikan migrasi aman untuk production (forward-only, reversible bila feasible).

## Titik edit utama

- Migrator: src/db/migrator.js.
- Migrasi: src/db/migrations/\*.
- Models & relasi: src/models/\* + src/models/index.js.
- DB config: src/config/database.js.
- Seed (lokal/dev): src/seed.js, src/seed_admin.js.
- Readiness: src/services/readinessService.js.

## Prosedur kerja

- Desain perubahan:
  - Apa yang ditambah (kolom/tabel/index/constraint), default/backfill strategy, dan dampak query.
- Migrasi:
  - Tambah migrasi baru, jangan edit migrasi lama kecuali repo belum dipakai.
  - Utamakan operasi yang aman: add column nullable → backfill → set not null.
  - Tambah index untuk lookup yang sering dipakai (identifier, orderId, transactionId).
- Models:
  - Sesuaikan definisi field, allowNull, unique, defaultValue.
  - Sesuaikan associations bila ada relasi baru.
- Aplikasi:
  - Update service yang membaca/menulis field baru.
  - Update readiness bila ada dependency baru untuk “ready”.
- Tests:
  - Tambah test migrator bila ada kondisi baru (mis. constraint/unique).
  - Tambah test API/service untuk memastikan perilaku baru.

## Checklist kualitas

- Migrasi idempotent dan punya down bila aman; jika tidak aman, down dilarang/ditolak.
- Uniqueness dan idempotensi untuk operasi uang diproteksi oleh DB constraint, bukan hanya logic.
- Tidak ada perubahan model tanpa migrasi yang setara.

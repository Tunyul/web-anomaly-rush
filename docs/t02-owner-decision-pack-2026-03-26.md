# T02 Owner Decision Pack

Tanggal dokumen: `26 Mar 2026`

Dokumen ini dipakai untuk mempersempit keputusan owner yang dibutuhkan agar `T02 Compliance` bisa ditutup tanpa asumsi dari developer.

## Keputusan Yang Wajib Dijawab Owner

1. market awal untuk launch Phase 1
2. currency awal yang benar-benar dibuka
3. game atau scope produk yang masuk launch
4. payment method awal yang benar-benar diizinkan
5. refund stance dasar:
   - tidak ada refund
   - refund terbatas
   - case-by-case manual
6. support contact resmi yang akan diumumkan
7. apakah launch hanya untuk user login + UID verified

## Format Jawaban Yang Paling Cepat

Jawab dalam format singkat:

- `Primary market: ...`
- `Currencies: ...`
- `Games in scope: ...`
- `Payment methods: ...`
- `Refund stance: ...`
- `Support email/channel: ...`
- `Guest checkout: yes/no`
- `UID verified required: yes/no`

## Pertanyaan Pendek Untuk Owner

1. market awal dibuka untuk negara mana dulu
2. apakah launch hanya memakai `IDR` dulu
3. apakah launch hanya untuk `Anomaly Rush` saja dulu
4. apakah semua checkout wajib lewat akun login dan `UID verified`
5. metode pembayaran apa yang benar-benar boleh diumumkan di Phase 1
6. apakah refund diumumkan sebagai `manual review only`
7. support user memakai email apa dan jam layanan apa

## Blocker Matrix

| Area     | Yang dibutuhkan                      | Status         |
| -------- | ------------------------------------ | -------------- |
| Market   | negara awal launch                   | menunggu owner |
| Legal    | wording final Terms/Privacy/Refund   | menunggu owner |
| Payments | payment method yang boleh diumumkan  | menunggu owner |
| Support  | email/channel resmi                  | menunggu owner |
| Risk     | refund stance dan exception boundary | menunggu owner |

## Yang Sudah Disiapkan Developer

- scaffold halaman `Terms`
- scaffold halaman `Privacy`
- scaffold halaman `Refund`
- scaffold halaman `Help`
- scaffold halaman `Support`
- config-driven launch scope placeholder
- endpoint publik untuk membaca launch scope placeholder

## Yang Belum Boleh Diasumsikan Developer

- market final
- wording legal final
- refund rule final
- support SLA final
- payment method final yang diumumkan ke user

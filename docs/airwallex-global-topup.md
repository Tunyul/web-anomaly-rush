# Airwallex Global Top-Up Setup

Dokumen ini menjelaskan setup payment provider untuk web top-up Anomaly Rush.

## Tujuan

Top-up web diposisikan untuk:

- pemain global
- browser-based checkout
- payment provider resmi di luar app

Provider yang dipakai:

- Airwallex

## Environment Variables

Lihat juga:

- [/.env.example](/home/tayo/projects/web-anomaly-rush/.env.example)

Field utama:

- `APP_BASE_URL`
- `AIRWALLEX_ENABLED`
- `AIRWALLEX_MODE`
- `AIRWALLEX_BASE_URL`
- `AIRWALLEX_CLIENT_ID`
- `AIRWALLEX_API_KEY`
- `AIRWALLEX_WEBHOOK_SECRET`
- `AIRWALLEX_RETURN_URL`
- `AIRWALLEX_API_VERSION`
- `AIRWALLEX_MOCK_MODE`

## Mode

### Development / Test

- `AIRWALLEX_MOCK_MODE=true`
- order tetap dibuat
- payment URL diarahkan ke mock return flow
- dev simulator masih bisa dipakai

### Production

- `AIRWALLEX_MOCK_MODE=false`
- wajib isi credential Airwallex
- wajib isi webhook secret
- order gagal dibuat jika provider tidak mengembalikan checkout URL

## Flow Backend

1. user login
2. user pilih paket top-up
3. backend generate `order_id`
4. backend buat payment session ke Airwallex
5. backend simpan `TopupTransaction` status `pending`
6. user diarahkan ke checkout URL
7. Airwallex kirim webhook ke server
8. server verifikasi signature webhook
9. server settle transaksi
10. wallet dan ledger diperbarui

## Flow Frontend

Homepage:

- informasi game
- update board
- entry ke top-up

Top-up page:

- account summary
- product selection
- global payment method selection
- payment link result
- development simulator hanya untuk mode mock

## Catatan Implementasi

- provider lama dummy `airwallet` sudah diganti ke `airwallex`
- signature verification webhook memakai raw request body
- selected payment method di frontend sekarang diarahkan ke metode global
- source of truth top-up tetap di backend, bukan di frontend

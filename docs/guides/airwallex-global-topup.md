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

- [/.env.example](../.env.example)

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
2. user harus punya `game UID` yang sudah linked dan verified
3. user pilih paket top-up
4. backend generate `order_id`
5. backend buat payment session ke Airwallex
6. backend simpan `TopupTransaction` status `pending`
7. user diarahkan ke checkout URL
8. Airwallex kirim webhook ke server
9. server verifikasi signature webhook
10. server settle transaksi
11. target transaksi tetap mengacu ke `game_uid` yang tersimpan di order

## Flow Frontend

Homepage:

- informasi game
- update board
- entry ke top-up
- shortcut resmi sekunder seperti social/community boleh ada, tetapi tidak boleh menutupi CTA utama

Top-up page:

- account summary
- status `game UID`
- product selection untuk katalog live aktif
- global payment method selection
- payment link result
- development simulator hanya untuk mode mock

## Catatan Implementasi

- provider lama dummy `airwallet` sudah diganti ke `airwallex`
- signature verification webhook memakai raw request body
- selected payment method di frontend sekarang diarahkan ke metode global
- katalog live Phase 1 saat ini dibatasi ke `diamond_100` dan `diamond_550`
- SKU roadmap seperti `portal_pass`, `rift_vip`, `clean_run`, dan `bundle_starter` tetap terlihat
  di surface publik tetapi ditolak dari checkout live
- source of truth top-up tetap di backend, bukan di frontend
- Airwallex hanya mengonfirmasi pembayaran, bukan memvalidasi target akun game

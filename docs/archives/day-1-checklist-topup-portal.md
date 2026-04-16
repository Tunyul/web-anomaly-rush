# Day 1 Checklist - Global Top-Up Portal

## Fokus Hari Ini

Kerjakan `T01 Scope freeze dan blueprint portal`.

Tujuan hari ini bukan coding UI. Tujuan hari ini adalah mengunci keputusan yang kalau salah akan merusak semua task berikutnya.

## Output Wajib Hari Ini

### 1. Lock Scope MVP

Putuskan bahwa `Phase 1` hanya mencakup:

- homepage portal resmi yang sederhana
- update / notice board dasar
- login web aman
- link akun web ke `game UID`
- verifikasi `game UID`
- top-up package selection
- Airwallex checkout
- webhook verification
- grant ke game server
- transaction history
- help / refund / privacy / terms

### 2. Lock Model Login dan UID

Putuskan salah satu:

- `SSO / login akun game`
- `web login + UID challenge verification`

Kalau ini belum dikunci, jangan lanjut ke implementasi top-up.

### 3. Lock Flow Order

Flow final yang harus dipakai:

1. user login
2. user punya `game UID` verified
3. user pilih paket
4. backend buat order `pending`
5. backend buat checkout Airwallex
6. payment success via webhook
7. backend grant ke game server
8. order jadi `success` hanya jika grant berhasil

### 4. Lock Status Order

Minimal pakai status ini:

- `pending`
- `paid`
- `granting`
- `success`
- `failed`
- `cancelled`
- `needs_manual_review`

### 5. Lock Halaman MVP

Halaman minimum:

- `Beranda`
- `Update`
- `Top Up`
- `Login`
- `Dashboard`
- `Help`
- `Privacy Policy`
- `Terms of Service`
- `Refund Policy`

Aturan halaman:

- `Beranda` = official portal, bukan dashboard
- `Top Up` = halaman transaksi khusus
- `Dashboard` = akun dan history
- social/community hanya pendukung sekunder

### 6. Lock API Boundary Antara Web dan Game Backend

Game backend wajib punya endpoint internal untuk:

- verify `game UID`
- get player summary
- grant gem/item
- get grant result / ack

Kalau endpoint ini belum ada, catat sebagai blocker utama.

### 7. Lock Information Architecture Awal

Putuskan sejak hari pertama:

- top-up harus ada di navigasi utama
- update/news harus terlihat dekat area atas landing
- CTA utama homepage hanya `Top Up` dan `Masuk / Dashboard`
- social/community boleh tampil, tapi tidak boleh mengambil fokus hero

## Deliverable Konkret Hari Ini

Hari ini minimal harus keluar 1 dokumen internal yang berisi:

- MVP scope final
- auth model final
- UID verification model final
- order lifecycle final
- order status list final
- web-to-game API list final
- blocker list
- struktur halaman final

## Jangan Dikerjakan Hari Ini

- styling landing tambahan
- animasi
- promo system
- reward system
- dashboard kosmetik
- multi-language tambahan

## Definisi Selesai Hari Ini

Hari pertama selesai kalau:

- tidak ada ambiguity pada flow top-up
- sudah jelas siapa sumber kebenaran `game UID`
- sudah jelas siapa yang melakukan grant
- sudah jelas kapan order boleh menjadi `success`
- sudah jelas bentuk portal dan jalur masuk ke top-up

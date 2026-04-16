# Solo Developer Global Top-Up Strategy

## Tujuan

Dokumen ini menetapkan strategi paling aman dan paling realistis untuk solo developer yang harus merilis website top-up game mobile.

Target utamanya bukan website “lengkap”. Target utamanya:

- bisa dipakai
- aman
- jelas untuk user
- bisa dipasarkan
- tidak bikin masalah operasional setelah live

## Prioritas Mutlak

Urutan prioritas yang benar:

1. `Login aman`
2. `Game UID terhubung dan tervalidasi`
3. `Top-up dan settlement benar`
4. `Riwayat transaksi dan support`
5. `Landing/info portal`

Kalau nomor `1-3` belum benar, website belum layak dipasarkan.

## Scope Phase 1

### Wajib

- homepage portal resmi yang sederhana
- update / notice board dasar
- login / register web
- link akun web ke `game UID`
- verifikasi bahwa user benar pemilik `game UID`
- pilih paket top-up
- checkout Airwallex
- webhook verification
- grant item/currency ke game server
- update transaction history
- halaman help / refund / privacy / terms

### Jangan dikerjakan dulu

- promo engine kompleks
- referral
- loyalty / reward browser
- CMS admin penuh
- social/community feature interaktif
- multi-language selain `id` dan `en`
- marketing microsite yang berat

Catatan:

- icon atau link channel resmi boleh ada sebagai trust cue sekunder
- yang ditunda adalah feature komunitas interaktif penuh, bukan keberadaan link channel resmi

## Arsitektur Minimum Yang Benar

### 0. Official Portal Layer

Website harus terasa seperti `official portal`, bukan seperti admin panel atau toko pihak ketiga.

Minimum bentuk portal:

- `Beranda`
- `Update`
- `Top Up`
- `Dashboard`
- `Help`

Prinsip:

- homepage membangun trust dan identitas
- top-up menjadi jalur primer di navigasi
- update terlihat dekat area atas
- dashboard tidak dijadikan landing utama
- social/community hanya jadi elemen sekunder

### 1. Website Backend

Website backend menangani:

- auth web
- session / JWT
- create order
- payment provider integration
- webhook verification
- audit log
- transaction history

### 2. Game Backend

Game backend wajib menyediakan API internal untuk:

- verify `game UID`
- ambil ringkasan akun game
- grant gem / currency / item ke akun game
- cek hasil grant

Kalau game backend belum punya API ini, top-up belum aman untuk dijual.

### 3. Payment Provider

Payment provider hanya mengonfirmasi pembayaran.

Payment provider tidak boleh jadi sumber kebenaran akun game.

## Cara Menghubungkan Web Login Dengan Game UID

Jangan pakai input UID bebas tanpa verifikasi kepemilikan.

Yang benar:

### Opsi A. Login pakai akun game / SSO

Paling bagus.

Flow:

- user login ke web memakai akun game
- backend sudah tahu `game UID`
- top-up langsung terkunci ke UID itu

### Opsi B. Link UID dengan challenge verifikasi

Kalau belum ada SSO, pakai challenge.

Flow:

- user login ke web
- user input `game UID`
- web kirim challenge code
- user menyelesaikan verifikasi dari sisi game
- backend menyimpan mapping `web_user_id -> game_uid`

Tanpa salah satu dua model ini, top-up rawan salah target dan fraud.

Untuk Phase 1 saat ini, default yang dipakai adalah:

- `web login + UID challenge verification`

## Flow Aman Yang Harus Dipakai

1. user login
2. user punya `game UID` yang sudah linked dan verified
3. user pilih paket
4. backend buat order `pending`
5. backend buat checkout session Airwallex
6. user bayar
7. Airwallex kirim webhook
8. backend verifikasi signature
9. backend validasi order dan amount
10. backend panggil game backend untuk grant ke `game UID`
11. jika grant sukses, transaksi jadi `success`
12. jika grant gagal, transaksi masuk `paid_not_granted` atau `needs_manual_review`

## Status Order Yang Direkomendasikan

Minimal pakai status ini:

- `pending`
- `paid`
- `granting`
- `success`
- `failed`
- `cancelled`
- `needs_manual_review`

Jangan langsung ubah `success` hanya karena payment provider bilang bayar sukses. `success` baru valid setelah grant ke game berhasil.

## Keamanan Yang Tidak Boleh Ditawar

### Login dan Session

- password hash dengan bcrypt/argon
- JWT pendek umur hidupnya
- refresh token rotation atau session invalidation
- rate limit login
- audit log login
- jangan expose data sensitif di frontend

### Payment

- webhook signature verification
- raw body validation
- idempotency key
- amount dan currency validation
- duplicate event protection
- order ownership validation

### UID dan Grant

- mapping `web user` ke `game UID` harus persistent
- grant API antar server harus pakai secret atau signed request
- grant operation harus idempotent
- simpan reference provider dan reference grant game
- semua kegagalan grant harus bisa direview manual

## Kondisi “Siap Dipasarkan”

Website baru layak dipasarkan jika semua ini sudah benar:

- login stabil
- user tidak bisa top-up ke UID sembarang
- payment success tidak pernah double grant
- ada history transaksi
- ada halaman bantuan dan policy
- ada flow penanganan refund / failed order / pending order
- ada monitoring untuk webhook dan grant
- landing/homepage terasa resmi dan tidak menyesatkan user soal posisi top-up

## Rekomendasi Praktis Untuk Solo Developer

- rilis `Phase 1` kecil tapi benar
- batasi market awal ke sedikit negara dulu
- batasi metode pembayaran awal ke yang paling stabil
- pakai `id` dan `en` saja dulu
- buat homepage portal minimal, jangan dekoratif berlebihan
- buat dashboard minimal, jangan dekoratif
- prioritaskan observability lebih tinggi dari desain tambahan
- siapkan manual reconciliation sejak awal
- letakkan social/community di footer atau rail sekunder, bukan di hero utama

## Kesimpulan

Kalau dikerjakan solo, produk yang paling masuk akal untuk cepat aman dan layak jual adalah:

- `official top-up portal`
- `official companion portal` dengan homepage yang jelas
- `secure login`
- `verified game UID link`
- `Airwallex checkout`
- `server-to-server grant to game backend`
- `transaction history + support/legal pages`

Semua fitur lain berada di bawah prioritas itu.

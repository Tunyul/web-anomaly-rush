# T01 Scope Freeze And Auth UID Decisions

Tanggal keputusan: `14-15 Mar 2026`

Dokumen ini menutup dua task awal web top-up:

- `14 Mar 2026`: lock scope MVP web top-up
- `15 Mar 2026`: putuskan model login final dan metode verifikasi `game UID`

## Keputusan Final 14 Mar 2026

### Posisi produk

Phase 1 diposisikan sebagai `official companion portal` dengan `official top-up center`, bukan admin panel dan bukan microsite promo berat.

### Scope MVP Phase 1

Yang masuk scope:

- homepage portal resmi yang sederhana
- update / notice board dasar
- login web aman
- link akun web ke `game UID`
- verifikasi kepemilikan `game UID`
- pilih paket top-up
- checkout Airwallex
- webhook verification
- grant item atau currency ke game backend
- transaction history
- help, refund, privacy, dan terms

Yang tidak masuk scope:

- promo engine kompleks
- loyalty atau reward browser
- referral
- CMS penuh
- fitur komunitas interaktif penuh
- multi-language selain `id` dan `en`
- dashboard kosmetik

### Halaman minimum

Halaman minimum yang harus ada di Phase 1:

- `Beranda`
- `Update / Notice Board` dasar, boleh menyatu di `Beranda` selama update resmi tetap mudah ditemukan
- `Top Up`
- `Login`
- `Dashboard`
- `Help`
- `Privacy Policy`
- `Terms of Service`
- `Refund Policy`

Aturan halaman yang dikunci:

- `Beranda` = official portal, bukan dashboard
- `Update` = notice, event, dan patch note
- `Top Up` = transaksi khusus
- `Dashboard` = akun, UID, dan riwayat
- social/community hanya elemen sekunder

### Flow order yang dikunci

Flow final yang dipakai:

1. user login ke web
2. user punya `game UID` yang sudah linked dan verified
3. user pilih paket
4. backend buat order `pending`
5. backend buat checkout Airwallex
6. user bayar
7. Airwallex kirim webhook
8. backend verifikasi signature dan amount
9. backend panggil game backend untuk grant ke `game UID`
10. order jadi `success` hanya jika grant berhasil

### Status order minimum

Status order yang dipakai untuk target arsitektur:

- `pending`
- `paid`
- `granting`
- `success`
- `failed`
- `cancelled`
- `needs_manual_review`

Catatan sinkronisasi:

- pada penutupan blueprint `25 Mar 2026`, status final diperluas untuk juga mencakup `expired`
- penambahan `expired` ini dianggap penyempurnaan lifecycle T01, bukan perubahan arah produk

## Keputusan Final 15 Mar 2026

### Model login yang dipilih

Keputusan Phase 1:

- pakai `web login + UID challenge verification`
- tidak memakai `game account SSO` untuk Phase 1

### Alasan keputusan

Alasan memilih model ini:

- repo sudah punya login web berbasis email atau username + password
- repo belum punya game account SSO
- verifikasi kepemilikan `game UID` tetap wajib supaya user tidak bisa top-up ke target sembarang
- model ini paling realistis untuk solo developer dan tetap aman jika implementasinya benar

### Aturan IA awal yang dikunci

- top-up harus ada di navigasi utama
- update harus terlihat dekat area atas landing
- CTA utama homepage dibatasi ke `Top Up` dan `Masuk / Dashboard`
- social/community boleh tampil sebagai trust cue sekunder, tapi tidak boleh mengambil fokus hero

### Aturan verifikasi UID

Aturan yang wajib dipakai:

- user harus login dulu sebelum menghubungkan `game UID`
- `game UID` tidak boleh dipakai bebas hanya dari input form
- backend harus mengirim challenge verification ke sisi game
- hanya `game UID` yang lolos challenge yang boleh di-link ke akun web
- top-up hanya boleh dibuat untuk `game UID` yang sudah linked dan verified
- perubahan `game UID` harus dicatat dan dibatasi

### Sumber kebenaran

Source of truth yang dikunci:

- identitas akun web: website backend
- validitas `game UID`: game backend
- status pembayaran: Airwallex
- status grant akhir: website backend setelah menerima hasil dari game backend

## Dampak Ke Repo Saat Keputusan Dibuat

Temuan pada saat keputusan ini dibuat:

- model user saat ini belum menyimpan `game UID` atau status verifikasinya
- top-up saat ini masih mengkredit wallet akun web yang sedang login
- transaksi saat itu belum memakai status `paid`, `granting`, `cancelled`, atau `needs_manual_review`
- boundary API internal web ke game backend untuk verify UID dan grant belum terdokumentasi di kode

## Perubahan Yang Wajib Menyusul

Perubahan minimum setelah keputusan ini:

- tambah persistent mapping `web_user_id -> game_uid`
- tambah status verifikasi dan timestamp verifikasi UID
- simpan `game_uid` pada transaksi top-up
- ubah settlement agar grant diarahkan ke `game UID`, bukan langsung ke wallet akun login
- perluas status transaksi agar sesuai flow final
- tambahkan audit log untuk link UID, verify UID, grant success, dan manual review

## Blocker Yang Sudah Terdeteksi

- game backend harus menyediakan endpoint internal untuk verify `game UID`
- game backend harus menyediakan endpoint player summary
- game backend harus menyediakan endpoint grant item atau currency
- game backend harus menyediakan hasil grant atau acknowledgment yang bisa diandalkan
- tanpa empat hal di atas, top-up Phase 1 belum aman untuk dipasarkan

## Definisi Selesai Untuk 14-15 Mar 2026

Task `14 Mar 2026` dan `15 Mar 2026` dianggap selesai jika:

- scope MVP sudah terkunci
- model login final sudah dipilih
- model verifikasi `game UID` sudah dipilih
- source of truth tiap sistem sudah jelas
- daftar perubahan teknis minimum dan blocker sudah jelas

## Lanjutan Ke Task Berikutnya

Task lanjutan `16 Mar 2026` dan `25 Mar 2026` sudah ditutup di [docs/t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md](./t01-portal-blueprint-lifecycle-api-boundary-2026-03-15.md).

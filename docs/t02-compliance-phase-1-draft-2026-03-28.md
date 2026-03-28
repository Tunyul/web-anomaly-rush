# T02 Compliance Phase 1 Draft

Tanggal dokumen: `28 Mar 2026`

Dokumen ini menutup bagian `owner-independent` dari `T02 Compliance` yang masih menggantung pada `27 Mar 2026` dan menjadi baseline draft untuk halaman `Terms`, `Privacy`, dan `Refund`.

## Status Ringkas

- draft legal dan policy publik sekarang sudah ada
- boundary support Phase 1 sekarang sudah tertulis
- baseline operasional yang mengikuti implementasi repo sekarang sudah bisa dipakai sebagai acuan internal
- keputusan owner tetap masih dibutuhkan untuk market final, identitas entitas legal, support contact publik, dan pengecualian refund final

## Baseline Operasional Yang Sudah Bisa Dikunci

- portal hanya untuk `Anomaly Rush`
- checkout dipakai lewat akun web yang login
- `guest checkout` tetap mati
- target fulfillment mengacu ke `game UID` yang sudah linked dan verified
- currency aktif default tetap `IDR` sampai owner membuka currency lain
- checkout browser memakai `Airwallex`
- order berbayar tetap bisa masuk `manual review` bila grant, fraud check, atau verifikasi fulfillment belum aman

## Draft Support Boundary Phase 1

Support web top-up hanya menangani:

- login portal yang berkaitan dengan akses order atau akun web
- status order, status payment, receipt, dan manual review order
- grant item atau currency yang gagal, tertunda, atau perlu verifikasi ulang
- duplicate charge atau mismatch antara payment settle dan fulfillment

Support web top-up tidak menangani:

- bug gameplay, balancing, progress game, ban, atau moderation
- kehilangan akun game di luar alur linking UID pada portal
- permintaan refund karena berubah pikiran setelah grant berhasil
- dispute tanpa `order ID`, bukti pembayaran, atau bukti masalah yang bisa diverifikasi

## Legal Minimum Untuk Draft Phase 1

`Terms` minimal harus menutup:

- cakupan layanan portal
- syarat akun, login, dan `UID verified`
- aturan validitas order dan manual review
- pembatasan penyalahgunaan, fraud, dan risk control
- batas support dan rute dispute

`Privacy` minimal harus menutup:

- kategori data akun, UID, transaksi, dan log operasional
- tujuan penggunaan data untuk auth, verification, payment, support, dan abuse prevention
- pihak ketiga yang terlibat pada payment dan operasi teknis
- prinsip retensi, keamanan, dan hak user untuk menghubungi operator

`Refund` minimal harus menutup:

- refund bukan hak otomatis
- semua klaim masuk `manual review`
- kasus yang layak direview
- kasus yang normalnya ditolak
- bukti minimum yang wajib dikirim user

## Readiness Draft Untuk Review Airwallex

Dari sisi repo, baseline yang sekarang sudah siap:

- halaman `Terms`, `Privacy`, `Refund`, `Help`, dan `Support`
- endpoint publik `launch-scope`
- draft service boundary untuk account, payment, grant, dan support
- copy publik yang menjelaskan login required, `UID verified`, dan `manual review`

Yang tetap belum bisa ditutup tanpa owner:

- nama entitas legal yang dipublikasikan
- alamat bisnis atau yurisdiksi legal
- market aktif yang diumumkan ke user
- support email atau channel resmi yang benar-benar dijaga
- wording final refund exception dan SLA support

## Remaining Owner Blockers

- `Primary market`
- `Active markets`
- `Support email/channel`
- `Support hours`
- `Entity name and legal address`
- `Refund exception boundary`
- `Published payment methods and currencies`

## Closure Status

- gap `27 Mar 2026` yang masih bisa dikerjakan developer tanpa keputusan owner sekarang sudah tertutup
- target `28 Mar 2026` untuk draft `Terms`, `Privacy`, dan `Refund` sekarang punya basis dokumen dan page content yang nyata
- `29 Mar 2026` tetap dipakai untuk finalisasi risk boundary dan daftar blocker yang masih tersisa

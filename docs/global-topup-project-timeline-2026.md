# Global Top-Up Project Timeline 2026

## Target

- Mulai kalender project: `14/04/2026`
- Hari kerja pertama di timeline: `15/04/2026`
- Hari `Selasa` tidak dihitung
- Rentang libur `17/04/2026 - 24/04/2026` tidak dihitung
- Siap UAT penuh: `21/06/2026`
- Siap launch prep: `26/06/2026`
- Target siap pakai: `05/07/2026`

## Aturan Timeline

- `1 task = 3-5 hari aktif`
- durasi dibagi menurut tingkat kesulitan
- `3 hari` untuk task ringan / monitoring / wrap-up
- `4 hari` untuk task sedang
- `5 hari` untuk task berat / rawan bug / integrasi tinggi
- durasi task sudah memuat toleransi untuk:
  - error AI
  - bug integrasi
  - revisi flow
  - rework teknis
  - perbaikan pasca test

## Fokus Solo Developer

Karena semua peran dipegang sendiri, urutan prioritasnya harus tetap keras:

1. `Login aman`
2. `Game UID terhubung dan tervalidasi`
3. `Top-up dan settlement benar`
4. `Grant ke game server`
5. `Riwayat transaksi + help/legal`
6. `Landing/info portal`

Kalau poin `1-4` belum benar, website belum layak dipasarkan.

## Phase 1 Yang Layak Dipasarkan

Yang wajib ada:

- login web aman
- akun web terhubung ke `game UID`
- verifikasi kepemilikan `game UID`
- create order `pending`
- checkout Airwallex
- webhook verification
- grant item / currency ke game server
- transaction history
- help, refund, privacy, terms

Yang ditunda:

- promo engine kompleks
- loyalty / reward layer
- referral
- CMS penuh
- fitur komunitas tambahan
- multi-language selain `id` dan `en`

## Timeline Task Block

| Tanggal | Tugas Utama | Detail Aktivitas | Jenis Pekerjaan | Status |
|---|---|---|---|---|
| 15 Apr 2026 - 26 Apr 2026 | T01 Scope freeze dan blueprint portal | `[4 hari aktif]` Lock scope produk, sitemap `Home/Update/Top Up/Dashboard/Help`, blueprint arsitektur backend/frontend/payment, dependency map. Durasi ini sudah memuat toleransi rework awal. | Review/Plan | Pending |
| 27 Apr 2026 - 1 May 2026 | T02 Compliance, policy, dan market scope | `[4 hari aktif]` Siapkan scope market awal, requirement KYB/KYC Airwallex, supported countries, draft `ToS/Privacy/Refund`, dan risk boundary market. Ada buffer untuk revisi legal/policy. | Admin/Setup | Pending |
| 2 May 2026 - 6 May 2026 | T03 Catalog, pricing, dan currency model | `[4 hari aktif]` Finalisasi mapping SKU game ke SKU web, pricing matrix, currency rule, bonus dasar, dan source of truth catalog. Buffer dipakai untuk penyesuaian price/currency. | Review/Plan | Pending |
| 7 May 2026 - 11 May 2026 | T04 Secure login, session, dan game UID linking | `[5 hari aktif]` Kerjakan login aman, route guard, session policy, link akun web ke `game UID`, verifikasi kepemilikan UID, dan validasi invalid UID mapping. Ini task berat, jadi dipasang durasi maksimum. | Coding | Pending |
| 13 May 2026 - 17 May 2026 | T05 Airwallex checkout dan create-order live flow | `[5 hari aktif]` Implement auth Airwallex, create-order `pending`, payment intent, return URL, provider metadata, live/mock switch, dan error handling checkout. Ada buffer untuk gap integrasi provider. | Coding | Pending |
| 18 May 2026 - 23 May 2026 | T06 Webhook, settlement, dan grant ke game server | `[5 hari aktif]` Aktifkan raw body capture, signature verification, idempotent settlement, validasi amount, grant callback ke game server, dan status manual review jika payment sukses tapi grant gagal. Ini task paling kritis. | Coding | Pending |
| 24 May 2026 - 28 May 2026 | T07 Top-up storefront global dan responsive UX | `[4 hari aktif]` Rapikan halaman top-up: package grid, payment methods global, order summary, feedback state, responsive layout, dan i18n dasar. Ada buffer untuk bug UI dan alur transaksi. | Coding | Pending |
| 29 May 2026 - 1 Jun 2026 | T08 Dashboard, receipt, dan transaction history | `[4 hari aktif]` Tampilkan data akun, `game UID`, wallet, receipt, granted amount, dan riwayat transaksi nyata dari backend. Buffer dipakai untuk sinkronisasi state order. | Coding | Pending |
| 3 Jun 2026 - 6 Jun 2026 | T09 Landing info, help, legal, dan trust content | `[4 hari aktif]` Jadikan website cukup jelas untuk dipasarkan: landing trust-first, help center, legal pages, refund/privacy links, dan official wording. Bukan fokus kosmetik. | Creative/Aset | Pending |
| 7 Jun 2026 - 11 Jun 2026 | T10 Risk, fraud, refund, dan support operations | `[4 hari aktif]` Siapkan manual review flow, refund SOP, support macro, abuse checklist, chargeback handling dasar, dan rule pending/failed order. Buffer dipakai untuk ops refinement. | Review/Plan | Pending |
| 12 Jun 2026 - 15 Jun 2026 | T11 Infra production, monitoring, dan backup | `[4 hari aktif]` Finalisasi domain, SSL, env secret, logging, health check, backup, alert dasar, dan deployment checklist. Ada toleransi untuk setup infra dan observability. | Admin/Setup | Pending |
| 17 Jun 2026 - 21 Jun 2026 | T12 QA, UAT, hardening, dan bug closure | `[5 hari aktif]` Jalankan cross-browser QA, payment scenario tests, UID/grant edge cases, localization check, lalu tutup blocker prioritas tinggi. Ini task berat kedua sesudah settlement. | Testing | Pending |
| 22 Jun 2026 - 26 Jun 2026 | T13 Launch prep, live credential, dan rollback | `[4 hari aktif]` Isi live credentials, register webhook production, smoke test full flow, verifikasi rollback plan, dan final go-live checklist. Buffer dipakai untuk issue cutover. | Admin/Setup | Pending |
| 27 Jun 2026 - 29 Jun 2026 | T14 Go-live dan hypercare awal | `[3 hari aktif]` Buka live, monitor webhook/order/grant, tangani issue cepat, dan jaga support awal. Task ini pendek tapi fokus penuh ke monitoring. | Bug Fixing | Pending |
| 1 Jul 2026 - 5 Jul 2026 | T15 Stabilization buffer dan manual reconciliation | `[5 hari aktif]` Sisakan blok toleransi untuk AI error, bug pasca-launch, manual reconciliation, support escalation, dan phase-2 backlog freeze. Ini buffer resmi, bukan task kosmetik. | Bug Fixing | Pending |

## Inti Rekomendasi

Kalau targetnya `bisa dipakai`, `aman`, dan `siap dipasarkan`, maka pusat scope tidak boleh bergeser dari ini:

- login aman
- `game UID` verified
- checkout Airwallex
- webhook aman
- grant ke game server
- history transaksi
- help/legal/support

Semua hal lain berada di bawah prioritas itu.

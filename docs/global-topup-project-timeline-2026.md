# Global Top-Up Project Timeline 2026

## Target

- Timeline existing developer game/mobile terakhir: `13/03/2026`
- Hari pertama timeline lanjutan web developer: `14/03/2026`
- Aturan final kerja: setiap `Selasa` libur
- Cuti / libur kerja: `17/03/2026 - 24/03/2026`
- Tanggal libur tidak dimasukkan ke timeline aktif
- Hari libur tidak memotong task; task yang sama lanjut di hari aktif berikutnya sampai durasi aktifnya selesai
- Sumber tanggal aktif harian ada di [docs/global-topup-project-timeline-2026.csv](./global-topup-project-timeline-2026.csv)
- Scope, auth/UID decision, dan blueprint portal terkunci: `25/03/2026`
- Compliance dan catalog foundation terkunci: `03/04/2026`
- Auth + UID foundation selesai: `19/04/2026`
- Checkout Airwallex siap diuji: `01/05/2026`
- Settlement + grant flow siap diuji: `09/05/2026`
- UAT / hardening lintas sistem selesai: `10/06/2026`
- Target go-live awal: `19/06/2026`
- Stabilization awal selesai: `29/06/2026`

## Aturan Timeline

- `1 task = 3-7 hari aktif`
- `3 hari` untuk dependency check, buffer kecil, atau task operasional yang terarah
- `4 hari` untuk task keputusan, policy, catalog, dashboard ringan, help/legal, atau support ops
- `5-6 hari` untuk task implementasi sedang yang menyentuh beberapa bagian sistem
- `7 hari` untuk task coding berat atau integrasi lintas sistem yang risikonya tinggi
- durasi dihitung berdasarkan tingkat kesulitan dan jumlah sistem yang disentuh, bukan sekadar dibagi rata
- hari libur hanya dilewati; task yang sama tetap lanjut sampai jatah hari aktifnya habis
- label `Coding`, `Admin/Setup`, `Testing`, `Creative/Aset`, `Review/Plan`, dan `Bug Fixing` adalah mode kerja dominan, bukan pembagian ke orang berbeda
- seluruh timeline ini diasumsikan dikerjakan `1 orang` yang merangkap scope, backend, frontend, integrasi, testing, dan ops dasar
- toleransi di dalam task hanya untuk debug kecil, retest, revisi minor, dan refactor ringan
- blocker besar seperti credential provider, dependency game backend, atau issue produksi tetap harus dipisah jadi task sendiri

## Fokus Solo Developer

Urutan prioritas kerja yang harus dijaga:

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
- help, refund, privacy, dan terms

Yang ditunda:

- promo engine kompleks
- loyalty / reward layer
- referral
- CMS penuh
- fitur komunitas tambahan
- multi-language selain `id` dan `en`

## Timeline Task Block

Catatan:

- tabel ini adalah ringkasan blok kerja
- kolom `Tanggal` adalah rentang kalender task
- tidak semua tanggal di dalam rentang itu aktif dikerjakan, karena `Selasa` dan cuti `17-24 Mar 2026` tetap dilewati
- CSV harian untuk sheet memakai gaya `Update Development` pada kickoff blok dan `Manual Log` pada pekerjaan harian

| Tanggal                   | Durasi       | Tugas Utama                                                 | Ringkasan Aktivitas                                                                                                                                                                                                                                                                                                                                                    | Jenis Pekerjaan | Status    |
| ------------------------- | ------------ | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- | --------- |
| 14 Mar 2026 - 25 Mar 2026 | 4 hari aktif | T01 Scope freeze, auth/UID decision, dan blueprint portal   | Kunci scope MVP, model login (`SSO` vs `web login + UID challenge`), lifecycle order, status order, sitemap, boundary API web ke game backend, dan daftar blocker awal.                                                                                                                                                                                                | Review/Plan     | Completed |
| 26 Mar 2026 - 29 Mar 2026 | 4 hari aktif | T02 Compliance, policy, market scope, dan blocker list      | Tetapkan market awal, syarat KYB/KYC Airwallex, draft legal/policy, risk boundary market, dan blocker operasional sebelum live. Per `26 Mar 2026`, task ini masih `Pending` karena keputusan market/legal masih menunggu owner, tetapi jalur paralel aman sudah dipull-forward: decision pack owner, scaffold legal/help/support, dan config launch-scope placeholder. | Admin/Setup     | Pending   |
| 30 Mar 2026 - 3 Apr 2026  | 4 hari aktif | T03 Catalog, pricing, currency, dan order status model      | Finalisasi mapping SKU game ke SKU web, pricing matrix, currency rule, bonus dasar, dan model status order backend.                                                                                                                                                                                                                                                    | Review/Plan     | Pending   |
| 4 Apr 2026 - 11 Apr 2026  | 7 hari aktif | T04 Auth web aman dan session hardening                     | Kerjakan login/register aman, session policy, rate limit, audit log login, route guard, dan hardening auth dasar.                                                                                                                                                                                                                                                      | Coding          | Pending   |
| 12 Apr 2026 - 19 Apr 2026 | 7 hari aktif | T05 UID linking, verification, dan game backend boundary    | Implement link `game UID`, ownership verification, player summary, dan contract request/response ke game backend.                                                                                                                                                                                                                                                      | Coding          | Pending   |
| 20 Apr 2026 - 23 Apr 2026 | 3 hari aktif | T06 Dependency readiness buffer (Airwallex, API game, env)  | Cek credential, webhook secret, callback URL, readiness API game backend, dan blocker integrasi sebelum payment flow penuh.                                                                                                                                                                                                                                            | Admin/Setup     | Pending   |
| 24 Apr 2026 - 1 May 2026  | 7 hari aktif | T07 Airwallex checkout dan create-order flow                | Implement auth Airwallex, create order `pending`, payment session, return URL, provider metadata, dan ownership validation.                                                                                                                                                                                                                                            | Coding          | Pending   |
| 2 May 2026 - 9 May 2026   | 7 hari aktif | T08 Webhook, settlement, grant, dan manual review pipeline  | Aktifkan raw body capture, signature verification, idempotency, settlement, grant ke game backend, dan fallback `needs_manual_review`.                                                                                                                                                                                                                                 | Coding          | Pending   |
| 10 May 2026 - 14 May 2026 | 4 hari aktif | T09 Top-up storefront dan responsive UX                     | Rapikan halaman top-up: account clarity, package grid, payment method, order summary, responsive layout, dan transaction guard.                                                                                                                                                                                                                                        | Coding          | Pending   |
| 15 May 2026 - 18 May 2026 | 4 hari aktif | T10 Dashboard, receipt, dan transaction history             | Tampilkan player summary, linked UID, receipt, granted amount, dan riwayat transaksi nyata dari backend.                                                                                                                                                                                                                                                               | Coding          | Pending   |
| 20 May 2026 - 23 May 2026 | 4 hari aktif | T11 Landing info, help, legal, dan trust content            | Jadikan portal cukup jelas untuk dipasarkan: hero + top-up entry, update board, help center, legal links, dan trust cue resmi.                                                                                                                                                                                                                                         | Creative/Aset   | Pending   |
| 24 May 2026 - 28 May 2026 | 4 hari aktif | T12 Risk, refund, support ops, dan manual review SOP        | Siapkan flow failed/pending order, support macro, refund SOP, abuse checklist, dan aturan manual review.                                                                                                                                                                                                                                                               | Review/Plan     | Pending   |
| 29 May 2026 - 1 Jun 2026  | 4 hari aktif | T13 Infra production, monitoring, backup, dan observability | Finalisasi domain, SSL, env secret, log, health check, backup, alert dasar, dan checklist deploy.                                                                                                                                                                                                                                                                      | Admin/Setup     | Pending   |
| 3 Jun 2026 - 10 Jun 2026  | 7 hari aktif | T14 Cross-system QA, UAT, dan hardening                     | Jalankan test end-to-end untuk login, UID verification, checkout, webhook, grant, failed order, receipt, localization, dan browser utama.                                                                                                                                                                                                                              | Testing         | Pending   |
| 11 Jun 2026 - 13 Jun 2026 | 3 hari aktif | T15 Launch dependency buffer dan cutover rehearsal          | Verifikasi dependency terakhir, dry-run cutover, simulasi rollback, dan smoke rehearsal sebelum launch.                                                                                                                                                                                                                                                                | Admin/Setup     | Pending   |
| 14 Jun 2026 - 18 Jun 2026 | 4 hari aktif | T16 Launch prep, live credential, dan rollback              | Masukkan live credential, register webhook production, cek callback live, final go-live checklist, dan rollback plan.                                                                                                                                                                                                                                                  | Admin/Setup     | Pending   |
| 19 Jun 2026 - 21 Jun 2026 | 3 hari aktif | T17 Go-live dan hypercare awal                              | Buka live, monitor order/webhook/grant, tangani issue cepat, dan jaga support awal dengan fokus penuh ke stabilitas.                                                                                                                                                                                                                                                   | Bug Fixing      | Pending   |
| 22 Jun 2026 - 29 Jun 2026 | 7 hari aktif | T18 Stabilization buffer dan manual reconciliation          | Sediakan slot pasca-launch untuk reconciliation, bug produksi, support escalation, chargeback awal, dan closure Phase 1.                                                                                                                                                                                                                                               | Bug Fixing      | Pending   |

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

## Sinkronisasi Realisasi 26 Mar 2026

Catatan ini memisahkan `rencana timeline` dari `realisasi repo` supaya status harian tidak menipu.

- Blok aktif pada timeline tetap `T02 Compliance`, tetapi pekerjaan inti compliance belum benar-benar dikerjakan pada `26 Mar 2026`.
- Keputusan inti T02 seperti market awal, batas rollout, refund stance, dan legal minimum masih menunggu owner, jadi developer tidak menutup task ini dengan asumsi sendiri.
- Waktu kerja `26 Mar 2026` habis untuk batch hardening teknis yang dipakai untuk merapikan hasil T01, menutup debt harian, dan membuat repo lebih siap untuk batch berikutnya.

Batch yang benar-benar terjadi di repo pada `26 Mar 2026`:

- Hardening auth, session, dan login UX: `remember me`, lihat password, safer auth messaging, refresh cookie `HttpOnly`, dan logout server-side.
- Perapihan motion dan navbar lintas halaman: perbaikan active-state landing, transisi antar halaman yang lebih bersih, feedback route ringan, dan bug hash navigation dari halaman lain.
- Perapihan dev flow lokal: helper domain lokal, default CORS `localhost` + `127.0.0.1`, live reload mengikuti hostname, dan reset database SQLite lokal.
- Maturity batch repo: `ESLint`, `Prettier`, `lint-staged`, `Husky pre-commit`, baseline `GitLab CI` + `Lighthouse CI`, mode CI `opt-in` untuk instance tanpa runner, sinkronisasi changelog/workflow docs, dan backup release `1.4.0-beta.8`.
- Observability batch repo: `request ID` correlation, header atau payload error yang aman untuk support, backend `Sentry`, redaksi data sensitif, dan dokumentasi env observability.
- Database discipline batch repo: `umzug`, baseline migration schema, bootstrap dev berbasis migration, runner migrate atau rollback, jalur CI untuk verifikasi migration, dan checklist pindah `SQLite` lokal ke `Postgres`.
- Scale-readiness batch repo: endpoint `/ready`, baseline `OpenTelemetry` opt-in, Redis-backed rate-limit store opt-in, dan guard production agar target database final memakai `PostgreSQL`.
- Parallel-track T02 batch: decision pack owner, daftar pertanyaan owner, scaffold halaman `Terms`/`Privacy`/`Refund`/`Help`/`Support`, endpoint launch-scope publik, dan konfigurasi launch-scope placeholder yang tinggal diisi setelah keputusan bisnis turun.

## Parallel Track Saat T02 Menunggu Owner

Jalur paralel ini sekarang sudah disiapkan di repo dan tidak mengubah status `T02`:

1. decision pack singkat untuk owner: market, currency, payment method, refund stance, support contact, dan batas rollout
2. daftar pertanyaan owner yang pendek dan langsung bisa dijawab
3. scaffold halaman `Terms`, `Privacy`, `Refund`, `Help`, dan `Support` tanpa wording legal final
4. config-driven launch scope untuk market aktif, currency aktif, payment method aktif, support contact, dan feature flag rollout
5. blocker T02 tetap terdokumentasi resmi agar status repo dan timeline jujur

Kesimpulan operasional:

- rekomendasi hardening dan repo-maturity untuk `26 Mar 2026` itu `benar` sebagai kerja pendukung kualitas dan closure T01
- rekomendasi itu `bukan` bukti bahwa `T02 Compliance` sudah selesai
- status timeline yang jujur tetap: `T02` masih `Pending`, bersifat `owner-dependent`, dan harus ditutup sebagai blok terpisah sesudah keputusan bisnis turun

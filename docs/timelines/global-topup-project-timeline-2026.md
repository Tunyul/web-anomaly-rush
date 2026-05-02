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
- Compliance dan catalog foundation terkunci: `02/04/2026`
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

| Tanggal                   | Durasi       | Tugas Utama                                                   | Ringkasan Aktivitas                                                                                                                                                                                                                                                               | Jenis Pekerjaan    | Status    |
| ------------------------- | ------------ | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | --------- |
| 14 Mar 2026 - 25 Mar 2026 | 4 hari aktif | T01 Scope freeze, auth/UID decision, dan blueprint portal     | Kunci scope MVP, model login (`SSO` vs `web login + UID challenge`), lifecycle order, status order, sitemap, boundary API web ke game backend, dan daftar blocker awal.                                                                                                           | Review/Plan        | Completed |
| 26 Mar 2026 - 29 Mar 2026 | 4 hari aktif | T02 compliance baseline, policy, dan boundary operasional     | Tutup pekerjaan owner-independent untuk draft legal/help/support, launch-scope publik, boundary support, dan catatan tooling MCP; keputusan market/legal final tetap menunggu owner, tetapi blok kerja developer untuk rentang ini sudah selesai.                                 | Admin/Setup        | Completed |
| 30 Mar 2026 - 2 Apr 2026  | 4 hari aktif | T03 catalog closure, hardening auth, dan portal stabilization | Kunci baseline katalog dan integritas SKU, tutup pricing/currency/bonus publication rule, map status provider, snapshot metadata checkout, modularisasi top-up/admin/auth, sapu bug browser lintas halaman, lalu cut release `1.5.0-beta.3` dan dorong branch/tag ke Git Rakhasa. | Coding/Admin/Setup | Completed |
| 4 Apr 2026 - 11 Apr 2026  | 7 hari aktif | T04 Auth web aman dan session hardening                       | Kerjakan login/register aman, session policy, rate limit, audit log login, route guard, dan hardening auth dasar.                                                                                                                                                                 | Coding             | Pending   |
| 12 Apr 2026 - 19 Apr 2026 | 7 hari aktif | T05 UID linking, verification, dan game backend boundary      | Implement link `game UID`, ownership verification, player summary, dan contract request/response ke game backend.                                                                                                                                                                 | Coding             | Pending   |
| 20 Apr 2026 - 23 Apr 2026 | 3 hari aktif | T06 Dependency readiness buffer (Airwallex, API game, env)    | Cek credential, webhook secret, callback URL, readiness API game backend, dan blocker integrasi sebelum payment flow penuh.                                                                                                                                                       | Admin/Setup        | Pending   |
| 24 Apr 2026 - 1 May 2026  | 7 hari aktif | T07 Airwallex checkout dan create-order flow                  | Implement auth Airwallex, create order `pending`, payment session, return URL, provider metadata, dan ownership validation.                                                                                                                                                       | Coding             | Pending   |
| 2 May 2026 - 9 May 2026   | 7 hari aktif | T08 Webhook, settlement, grant, dan manual review pipeline    | Aktifkan raw body capture, signature verification, idempotency, settlement, grant ke game backend, dan fallback `needs_manual_review`.                                                                                                                                            | Coding             | Pending   |
| 10 May 2026 - 14 May 2026 | 4 hari aktif | T09 Top-up storefront dan responsive UX                       | Rapikan halaman top-up: account clarity, package grid, payment method, order summary, responsive layout, dan transaction guard.                                                                                                                                                   | Coding             | Pending   |
| 15 May 2026 - 18 May 2026 | 4 hari aktif | T10 Dashboard, receipt, dan transaction history               | Tampilkan player summary, linked UID, receipt, granted amount, dan riwayat transaksi nyata dari backend.                                                                                                                                                                          | Coding             | Pending   |
| 20 May 2026 - 23 May 2026 | 4 hari aktif | T11 Landing info, help, legal, dan trust content              | Jadikan portal cukup jelas untuk dipasarkan: hero + top-up entry, update board, help center, legal links, dan trust cue resmi.                                                                                                                                                    | Creative/Aset      | Pending   |
| 24 May 2026 - 28 May 2026 | 4 hari aktif | T12 Risk, refund, support ops, dan manual review SOP          | Siapkan flow failed/pending order, support macro, refund SOP, abuse checklist, dan aturan manual review.                                                                                                                                                                          | Review/Plan        | Pending   |
| 29 May 2026 - 1 Jun 2026  | 4 hari aktif | T13 Infra production, monitoring, backup, dan observability   | Finalisasi domain, SSL, env secret, log, health check, backup, alert dasar, dan checklist deploy.                                                                                                                                                                                 | Admin/Setup        | Pending   |
| 3 Jun 2026 - 10 Jun 2026  | 7 hari aktif | T14 Cross-system QA, UAT, dan hardening                       | Jalankan test end-to-end untuk login, UID verification, checkout, webhook, grant, failed order, receipt, localization, dan browser utama.                                                                                                                                         | Testing            | Pending   |
| 11 Jun 2026 - 13 Jun 2026 | 3 hari aktif | T15 Launch dependency buffer dan cutover rehearsal            | Verifikasi dependency terakhir, dry-run cutover, simulasi rollback, dan smoke rehearsal sebelum launch.                                                                                                                                                                           | Admin/Setup        | Pending   |
| 14 Jun 2026 - 18 Jun 2026 | 4 hari aktif | T16 Launch prep, live credential, dan rollback                | Masukkan live credential, register webhook production, cek callback live, final go-live checklist, dan rollback plan.                                                                                                                                                             | Admin/Setup        | Pending   |
| 19 Jun 2026 - 21 Jun 2026 | 3 hari aktif | T17 Go-live dan hypercare awal                                | Buka live, monitor order/webhook/grant, tangani issue cepat, dan jaga support awal dengan fokus penuh ke stabilitas.                                                                                                                                                              | Bug Fixing         | Pending   |
| 22 Jun 2026 - 29 Jun 2026 | 7 hari aktif | T18 Stabilization buffer dan manual reconciliation            | Sediakan slot pasca-launch untuk reconciliation, bug produksi, support escalation, chargeback awal, dan closure Phase 1.                                                                                                                                                          | Bug Fixing         | Pending   |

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

## Sinkronisasi Realisasi 27 Mar 2026

Catatan ini melanjutkan pemisahan antara `rencana timeline` dan `realisasi repo` pada hari aktif kedua blok `T02`.

- Blok aktif pada timeline tetap `T02 Compliance`, tetapi pekerjaan compliance inti masih belum bisa ditutup pada `27 Mar 2026`.
- Review `KYB/KYC Airwallex`, legal minimum, refund stance, support boundary, dan market awal tetap membutuhkan keputusan owner, jadi developer tetap tidak mengunci wording atau policy final sendiri.
- Waktu kerja `27 Mar 2026` dipakai untuk menutup fondasi identitas produk, alat analisa, dan jalur navigasi portal supaya saat keputusan bisnis turun, implementasi tidak perlu balik lagi ke struktur dasar.

Batch yang benar-benar terjadi di repo pada `27 Mar 2026`:

- Product lock batch: penguncian konsep inti `Anomaly Rush` untuk gameplay, tone `family-friendly absurd runner`, ekonomi `coins` dan `diamond`, dua-layer subscription, model `no ads`, baseline world, roster anomali awal, boss signature, dan arah asset web.
- Portal identity batch: landing, top-up, dashboard, help/legal, footer, dan sistem heading dirapikan agar berbicara dalam bahasa produk game yang sama, bukan kombinasi panel admin dan store generik.
- Media tooling batch: pemasangan `ImageMagick`, `ExifTool`, `FFprobe`, dan `Tesseract`, lalu penambahan jalur `doctor` dan `audit` repo untuk analisa media dan browser.
- Screenshot reference batch: pembacaan screenshot game aktif dipakai untuk mengunci baseline visual `bukit-gunung, jurang, ground naik turun`, readability threat, reward loop, dan batas family-friendly.
- Navigation batch: navbar diperluas ke `Jalur`, `Anomali`, dan `Sorotan`, lalu section URL publik dibersihkan dari hash menjadi alias route `/jalur`, `/anomali`, `/sorotan`, dan `/update`, termasuk sinkronisasi footer, CTA, dan audit browser lintas halaman.
- Release batch: release dinaikkan ke `1.5.0-beta.1`, changelog harian `27 Mar 2026` disinkronkan, tag release dibuat, dan perubahan didorong ke remote.

Kesimpulan operasional:

- kerja `27 Mar 2026` `bukan` closure compliance
- kerja `27 Mar 2026` adalah `product lock + portal identity + tooling + navigation cleanup`
- status timeline yang jujur tetap: `T02` masih `Pending`, tetap `owner-dependent`, tetapi jalur implementasi portal sudah jauh lebih siap dan tidak lagi generik

## Sinkronisasi Realisasi 28 Mar 2026

Catatan ini menutup bagian `owner-independent` dari blok `T02` tanpa memalsukan fakta bahwa beberapa keputusan bisnis masih tertahan.

- keputusan owner untuk market final, identitas legal, support contact publik, dan refund exception final masih belum turun, jadi blok `T02` secara makro tetap `Pending`
- gap kerja yang masih bisa dikerjakan developer dari konteks `27 Mar 2026` sekarang sudah ditutup melalui draft compliance Phase 1, support boundary, dan legal minimum yang eksplisit
- target kerja `28 Mar 2026` sekarang selesai karena halaman `Terms`, `Privacy`, dan `Refund` sudah berubah dari scaffold menjadi draft operasional yang nyata
- halaman `Help` dan `Support` ikut dirapikan agar jalur eskalasi, scope support, dan bukti minimum untuk investigasi tidak lagi samar
- source of truth `launch-scope` sekarang memberi status draft Phase 1 dan state publikasi support, bukan hanya placeholder kosong
- portal publik juga sudah dipaksa kembali ke fungsi inti sebagai web top-up resmi, bukan dashboard misi atau panel dekoratif
- area admin sementara sekarang sudah punya satu halaman monitor operasional untuk user, order, wallet, UID, dan audit log

Batch yang benar-benar terjadi di repo pada `28 Mar 2026`:

- Draft compliance note: dokumen [docs/t02-compliance-phase-1-draft-2026-03-28.md](./t02-compliance-phase-1-draft-2026-03-28.md) dibuat untuk menutup baseline operasional, legal minimum, support boundary, dan blocker owner yang masih tersisa.
- Draft legal pages: halaman `Terms`, `Privacy`, dan `Refund` diubah menjadi draft Phase 1 yang memuat service scope, data categories, refund review cases, evidence requirement, dan batas tanggung jawab yang konsisten dengan flow backend.
- Support boundary pass: halaman `Help` dan `Support` dirapikan agar issue yang ditangani, issue di luar scope, dan data minimum untuk investigasi tampil jelas.
- Launch-scope draft pass: fallback config `launch-scope` diubah agar state draft dan publikasi support terbaca lebih jujur di surface publik.
- Portal refocus batch: landing, top-up, dashboard, help/legal, shared nav, footer, dan copy pendukung dikembalikan ke konteks `official top-up webstore`, sementara jargon mission board, lane dekoratif, dan anomaly tracker dibuang dari surface user.
- Admin panel batch: halaman `/admin` ditambahkan sebagai monitor satu view untuk statistik user, wallet, `Game UID`, transaksi, dan audit log dengan tombol refresh, filter status, copy order atau email, toggle active user, dan simulasi success untuk flow mock development.
- Auth/startup cleanup batch: warning `url.parse()` dihilangkan lewat lazy OpenAPI load, password flow aktif dipindahkan ke `scrypt`, fallback `bcrypt` lama dipertahankan untuk kompatibilitas, dan coverage backend ditambah untuk admin monitor serta aksi admin.
- UI polish & brand assets batch: perapihan CSS portal (nav, landing, footer, info-page), template terkait, integrasi aset merek (hero, portrait, social card), alur generate gambar lokal, dan audit screenshot permukaan portal.
- Dokumentasi changelog batch: catatan rilis dan marker **v1.5.0-beta.2** diselaraskan di `CHANGELOG` dan metadata publik untuk batch 28 Mar (lihat entri changelog tanggal tersebut).

Kesimpulan operasional:

- kerja `28 Mar 2026` `menyelesaikan` target draft policy harian
- kerja `28 Mar 2026` `menutup` bagian compliance yang bisa dikerjakan tanpa owner sekaligus merapikan ulang surface portal dan monitor admin agar siap dipakai
- **Catatan versi:** rentang **29–30 Mar 2026** tetap berada pada marker **`1.5.0-beta.2`**; marker baru **`1.5.0-beta.3`** baru dipotong pada **2 Apr 2026** setelah batch hardening dan browser stabilization selesai.

## Sinkronisasi Realisasi 29 Mar 2026

Pekerjaan yang tercatat selesai pada histori repo:

- Commit repo **`f885c96`**: `chore(2026-03-29): add MCP analysis and game backend simulator`.
- [docs/notes_mcp_analysis.md](./notes_mcp_analysis.md) mencatat MCP yang tersedia, gap tooling database/tunneling, dan kebutuhan simulator backend game.
- [scripts/mcp-game-backend.js](../scripts/mcp-game-backend.js) ditambahkan untuk simulasi `ping`, `verify_uid`, dan `grant` dengan latensi/failure lokal.
- **Catatan sinkronisasi:** changelog `1.5.0-beta.2` masih mengelompokkan risk-boundary compliance ke bagian **29 Mar** sebagai kronologi kerja, tetapi commit repo untuk dokumen compliance itu sendiri masuk pada batch **30 Mar** (`1e676b0`).

## Sinkronisasi Realisasi 30 Mar 2026

Pekerjaan yang tercatat selesai pada histori repo:

- Commit repo **`1e676b0`**: `docs: define phase 1 compliance and risk boundary`.
- Commit repo **`f1b0e84`**: `feat: implement catalog integrity guard`.
- Commit repo **`3da29bd`**: `chore: release 1.5.0-beta.2`.
- Commit repo **`4212308`**: `chore(2026-03-30): align MCP editor config and settlement follow-ups`.
- [docs/t03-catalog-source-of-truth.md](./t03-catalog-source-of-truth.md) mengunci matriks produk Phase 1, aturan satu-ke-satu `id`, dan catatan `amount` tampilan vs grant.
- `src/utils/catalogIntegrity.js` dan `test/catalog.test.js` menutup guard sinkronisasi `products.js` ↔ `skuMapper.js`.
- OpenAPI dan test API diselaraskan ke `diamond_*`, `category`, dan hasil grant aktual.
- Tag **`v1.5.0-beta.2`** dibuat untuk release marker batch ini dan dipush ke remote pada **2 Apr 2026** saat sinkronisasi histori release.

Blok T03 ditutup pada `2 Apr 2026` melalui runtime policy katalog, status-map provider, dan snapshot metadata checkout.

## Sinkronisasi Realisasi 1 Apr 2026

Pekerjaan yang tercatat selesai pada histori repo:

- Commit repo **`82ca855`**: `feat(2026-04-01): harden auth and modularize top-up admin flows`.
- [docs/worklog-2026-03-28-03-29.md](./worklog-2026-03-28-03-29.md) dan [docs/refinement-and-improvement-plan-2026-03-31.md](./refinement-and-improvement-plan-2026-03-31.md) ditambahkan untuk merangkum backlog refinement dan realisasi batch akhir Maret.
- Hardening backend/auth meliputi perubahan di `src/app.js`, `src/controllers/authController.js`, `src/middleware/auth.js`, `src/middleware/validation.js`, `src/db/migrator.js`, dan helper auth terkait.
- Modularisasi top-up/admin shell meliputi [public/js/topup-ui.js](../public/js/topup-ui.js), [public/js/topup-utils.js](../public/js/topup-utils.js), update `public/js/topup.js`, helper global di `public/js/language.js`, dan ekspansi [public/js/portal-nav.js](../public/js/portal-nav.js).
- `public/admin.html` dipasangi shared nav/footer agar shell admin mengikuti portal utama.

## Sinkronisasi Realisasi 2 Apr 2026

Pekerjaan yang tercatat selesai pada histori repo:

- Commit repo **`c319c9c`**: `fix(2026-04-02): restore cross-page UI routing and browser flows`.
- Commit repo **`f13464d`**: `chore(release): cut 1.5.0-beta.3`.
- Commit repo **`ff8be9e`**: `fix(portal): stabilize navbar bootstrap and shared chrome`.
- Commit repo **`24f4bff`**: `fix(portal): self-host fonts and stabilize navbar render`.
- Landing page diperbaiki agar route nyata tidak lagi tertahan oleh logic section-scroll, floating social kembali muncul, update actions dan platform badges kembali terhubung ke data aktif, dan carousel kembali sinkron per slide.
- Dashboard dan admin dibersihkan dari runtime error (`getCurrentUser`, race render, overview compatibility), challenge copy button dipulihkan, dan copy publik dibersihkan dari istilah kabur yang tersisa.
- Release marker dinaikkan ke **`1.5.0-beta.3`** di `package.json`, `package-lock.json`, OpenAPI, landing release card, dan `CHANGELOG.md`.
- Tag **`v1.5.0-beta.2`** dan **`v1.5.0-beta.3`** dipush ke Git Rakhasa bersamaan dengan sinkronisasi branch `develop`.
- Shared navbar dirapikan menjadi satu shell utama tanpa nested card, floating social rail dipulihkan dengan perilaku tampil dari atas lalu hide saat footer, dan scrollbar global diselaraskan ke tema portal.
- Bootstrap navbar ditutup dari drift bahasa atau auth yang telat, lalu sumber drift 1-2 detik terakhir dibersihkan dengan self-host `Fredoka` dan `Nunito`, preload font lokal, dan penghapusan dependensi Google Fonts pada halaman publik dan admin.

## Sinkronisasi Realisasi 3 Apr 2026

Pekerjaan yang tercatat selesai pada working tree:

- Sinkronkan [e2e/smoke.spec.js](../e2e/smoke.spec.js) ke shared-nav route publik yang aktif sekarang dan browser state `auth_session_v1`, lalu tambah coverage untuk memastikan session dashboard tetap pulih setelah reload penuh.
- Jalur browser `login -> dashboard -> reload -> logout` diverifikasi hijau dalam satu pass smoke, sehingga gap Wave 3 auth hardening tentang restore session lintas reload sekarang tertutup.
- Build OpenAPI di [src/config/openapi.js](../src/config/openapi.js) dibungkus agar warning dependency `DEP0169` dari `swagger-jsdoc` tidak lagi keluar saat `/api-docs` pertama kali dirender, tanpa menyapu warning runtime lain.
- Catatan eksekusi auth di [docs/solo-dev-maturity-execution-plan-2026-03-26.md](./solo-dev-maturity-execution-plan-2026-03-26.md) diselaraskan agar TODO reload-session tidak lagi tertulis terbuka.
- Landing hero sekarang autoplay tiap 6 detik dengan pause atau resume yang aman untuk hover, focus, touch swipe, pointer control, dan perubahan visibilitas tab.
- Smoke browser ditambah untuk memastikan carousel benar-benar berputar otomatis dan active state nav `/update` tetap benar setelah pindah halaman.
- Refresh state di dashboard dan top-up dihaluskan agar data lama tidak langsung hilang saat fetch ulang, lalu label tombol dan auth link dijaga tetap satu baris untuk menekan jitter layout.
- Landing diaudit ulang pada viewport desktop `1090x768` per section, lalu hero, signal, update, dan CTA dipadatkan agar tinggi panel turun, ruang kosong berkurang, dan copy publik terasa lebih generik.
- Halaman [Help](../public/help.html) dipadatkan ulang dengan hero yang lebih singkat, pills alur login-UID-order, blok langkah bernomor, dan dua kartu escalation atau data minimum yang lebih generik lalu lebih cepat dipindai pada desktop.
- Locale [Indonesia](../public/locales/id/translation.json) dan [English](../public/locales/en/translation.json) untuk help disingkat agar halaman ini tidak lagi terasa seperti duplikasi support, lalu smoke browser menambah coverage render help publik.

## Sinkronisasi Realisasi 4 Apr 2026

Pekerjaan yang tercatat selesai pada working tree:

- Halaman [Help](../public/help.html), [Support](../public/support.html), [Terms](../public/terms.html), [Privacy](../public/privacy.html), dan [Refund](../public/refund.html) dilengkapi lagi dengan quick nav, quick action, matriks troubleshooting, FAQ, dan sidebar ringkas supaya semua blok panduan yang sudah disiapkan di locale benar-benar tampil ke user.
- Runtime [info-page.js](../public/js/info-page.js) diperbaiki agar label status hero tidak lagi menimpa value support seperti email placeholder atau jam layanan saat locale berubah atau data `launch-scope` masih dimuat.
- Copy ID/EN di [public/locales/id/translation.json](../public/locales/id/translation.json) dan [public/locales/en/translation.json](../public/locales/en/translation.json) diringkas lagi supaya hero, banner, action label, dan policy summary lebih langsung dibaca tanpa mengubah boundary produk Phase 1.
- HTML fallback statis, changelog, dan test publik diselaraskan lagi agar browser tanpa JS, crawler, dan suite verifikasi membaca isi halaman yang sama dengan surface runtime.
- Verifikasi ditutup dengan smoke Playwright help publik dan test API legal/help pages, lalu marker release tetap di **`1.5.0-beta.3`** dengan sinkronisasi tanggal changelog ke **`4 Apr 2026`** tanpa bump versi baru.
- Catatan timeline: blok makro aktif masih **`T04 Auth Hardening`** dan tetap **Pending**; kerja `4 Apr 2026` dipakai untuk menutup batch surface publik/info-page yang tersisa agar baseline help/legal tidak lagi setengah aktif.

## Sinkronisasi Realisasi 5 Apr 2026

Pekerjaan yang tercatat selesai pada working tree:

- Landing command deck dipadatkan ulang agar lebih sederhana, lebih mudah dipindai, dan tidak
  terasa seperti panel terpisah dari section lain; fokus visual dipindahkan ke lane aktif dan CTA
  utama tanpa dekorasi berlebihan.
- Flow copy untuk lane `Store`, `Account`, dan `Help` diringkas agar jalur tindakan lebih jelas:
  baca ringkasannya, pilih lane, lalu masuk ke halaman aksi.
- Typography hero dikencangkan untuk menurunkan risiko title wrap pada slide desktop; state teks
  panjang `ACCOUNT AND ORDERS` diganti menjadi `ACCOUNT FLOW`.
- Marker release dinaikkan ke **`1.6.0-beta.3`** dan disinkronkan ke package metadata, OpenAPI,
  locale, landing data, shell data, README, dan smoke assertion.
- Verifikasi ditutup dengan build UI, lint, dan smoke landing command deck; dev server tetap
  dipakai sebagai baseline validasi visual cepat.

| Task                           | Status    | Durasi aktif | Milestone                                                                       |
| ------------------------------ | --------- | ------------ | ------------------------------------------------------------------------------- |
| Landing Simplification Batch   | Completed | 1 hari aktif | Command deck landing lebih ringan dan alur baca → pilih lane → aksi lebih jelas |
| Release Sync Batch             | Completed | 1 hari aktif | Marker **`1.6.0-beta.3`** tetap aktif dan sinkron lintas package/OpenAPI/locale |
| Hero Readability Stabilization | Completed | 1 hari aktif | Risiko wrap headline desktop turun dan smoke assertion hero ikut stabil         |

## Sinkronisasi Realisasi 6 Apr 2026

Pekerjaan yang tercatat selesai pada working tree:

- Route minimum stage 1 ditutup menjadi satu portal utuh: `/`, `/topup`, `/login`, `/dashboard`,
  `/orders`, `/orders/:id`, dan `/help`.
- Katalog top-up dipindahkan penuh ke tujuh `product_id` source-of-truth game:
  `gems_small`, `gems_standard`, `gems_big`, `gems_mega`, `starter_bundle`,
  `progress_bundle`, dan `cosmetic_bundle`.
- Flow login atau lookup akun, dashboard wallet, riwayat order, dan detail order dipoles ulang
  supaya lebih resmi, lebih mudah dipindai di mobile, dan siap diganti ke backend nyata tanpa
  grant dari frontend.
- Endpoint backend order detail ditambahkan agar create-order bisa langsung mengarah ke tracking
  URL resmi dan state order dapat dipantau sampai final.
- Landing di-upgrade menjadi surface resmi yang lebih profesional dengan hero lebih kuat, feature
  highlight, testimonial, footer kontak, penggunaan asset game lokal, hover state, dan loading
  gambar yang lebih efisien.
- Setelah histori `develop` dinormalisasi pada `10 Apr 2026`, effective branch state 6 Apr kini
  direpresentasikan oleh commit batch `ad027a8`, lalu commit docs sync `a93af96`.
- Marker lama `033d03a -> 5f97ca6` diarsipkan ke branch backup karena seluruh commit sesudah
  `033d03a` memakai tree yang identik dan tidak membawa delta file tambahan.
- Verifikasi ditutup dengan build, lint, test API, seluruh test backend, smoke route minimum,
  smoke Playwright landing, dan browser audit yang diselaraskan ke struktur landing baru.
- Catatan timeline: blok makro aktif masih **`T04 Auth Hardening`** dan tetap **Pending**; kerja
  `6 Apr 2026` dipakai untuk batch implementasi portal resmi stage 1 dan sinkronisasi runtime
  order atau katalog agar baseline user-facing benar-benar siap dipresentasikan.

| Task                                  | Status    | Durasi aktif | Milestone                                                                              |
| ------------------------------------- | --------- | ------------ | -------------------------------------------------------------------------------------- |
| Stage-1 Official Portal Batch         | Completed | 1 hari aktif | Seluruh route minimum stage 1 hidup dan saling terhubung                               |
| Catalog + Order Tracking Alignment    | Completed | 1 hari aktif | Tujuh SKU game live di runtime dan flow `/orders` + `/orders/:id` aktif                |
| Professional Landing Upgrade Batch    | Completed | 1 hari aktif | Landing resmi dengan hero, features, testimonial, footer kontak, dan audit hijau       |
| Changelog + Timeline Sync Batch       | Completed | 1 hari aktif | Commit `a93af96` merapikan changelog dan timeline sesudah batch portal stage 1 selesai |
| Validation + Browser Audit Sync Batch | Completed | 1 hari aktif | Build, lint, backend tests, smoke landing, dan audit browser ditutup tanpa bump versi  |

## Sinkronisasi Realisasi 8 Apr 2026

Pekerjaan yang tercatat pada histori lokal:

- Local workspace dibuatkan checkpoint lewat stash `1af7143` dan `501f745` sebelum branch
  `develop` dipulihkan lagi.
- Tidak ada commit kanonik ke branch dan tidak ada push ke Git Rakhasa pada hari ini.
- Dua stash tersebut murni checkpoint lokal dan tidak pernah menjadi commit branch remote.
- Catatan timeline: blok makro **`T04 Auth Hardening`** tetap **Pending** dan belum bergerak
  pada hari ini.

## Sinkronisasi Realisasi 9 Apr 2026

Pekerjaan yang tercatat pada histori branch:

- Git Rakhasa / `origin/develop` bergerak ke commit `42ca21c` dengan upgrade hero berbasis GSAP,
  sprite animation, layout hero baru, dan cache-busting asset.
- Scope commit remote mencakup penambahan `frontend/animations/landing.js`,
  `docs/frontend/animation-guide.md`, `public/assets/characters/run/izan_run.gif`, revisi
  `public/css/landing.css`, `public/index.html`, `public/js/landing-renderer.js`, serta bump
  versi ke `1.6.0-beta.4`.
- Branch lokal `develop` lalu divergen dengan dua commit tambahan: `8b2b455` (hero bilingual +
  runtime animation) dan `68bfc48` (eksperimen hero background-only + 3-clone hills).
- Dua commit lokal tersebut tidak dipush ke Git Rakhasa dan tidak punya tag release.
- Marker branch pada commit remote tetap tertulis `1.6.0-beta.4`, sementara branch lokal drift ke
  `1.6.0-beta.5` lalu `1.6.0-beta.6`.
- Pada hari yang sama tag `v1.6.0-beta.4` masih tertinggal di commit batch 6 Apr; parity tag vs
  branch baru ditutup pada `10 Apr 2026` saat tag dipindah ke `42ca21c`.

## Sinkronisasi Realisasi 10 Apr 2026

Pekerjaan yang tercatat selesai pada working tree:

- Audit histori `develop` lokal vs `origin/develop` untuk memetakan commit kanonik, commit
  lokal-only, tag yang meleset, dan celah timeline 8-10 Apr.
- Branch lama diamankan ke `backup/develop-pre-rewrite-20260410`, lalu rantai 6 Apr
  dinormalisasi agar marker empty/no-op tidak lagi menjadi histori kanonik `develop`.
- `CHANGELOG.md` dinormalisasi agar update yang sudah dipush dibedakan dari eksperimen lokal yang
  belum dipush.
- Timeline markdown, CSV, dan TSV diselaraskan agar 8-10 Apr mencerminkan recovery workspace,
  branch divergence, dan batch rekonsiliasi histori, bukan progress palsu **`T04 Auth Hardening`**.
- Tag `v1.6.0-beta.4` diretargit ke `42ca21c` agar parity tag vs branch Git
  Rakhasa kembali sinkron sesudah rewrite branch.

## Toggle Deskripsi Commit Git Rakhasa 5 Apr - 10 Apr 2026

<details>
<summary>5 Apr 2026 - commit remote yang benar-benar tercatat</summary>

- `04badcd` `chore(tooling): sync vendors and stabilize dev watch`
- `5d3445f` `feat(portal): expand vue shells across core pages`
- `5a64299` `chore(release): document 1.6.0-beta.2 rollout`
- `5e1eb5f` `fix(audit): harden page asset delivery`
- `1007855` `feat(toggle:landing-refresh:on): simplify landing/topup UX flow and cut 1.6.0-beta.3`
- Ringkasan kerja:
  - tooling frontend dan vendor browser distabilkan
  - shell Vue diperluas ke halaman inti
  - rollout `1.6.0-beta.2` didokumentasikan
  - asset delivery publik dibetulkan
  - landing/top-up dipadatkan dan marker kerja `1.6.0-beta.3` diaktifkan

</details>

<details>
<summary>6 Apr 2026 - commit remote kanonik sesudah rewrite histori</summary>

- `ad027a8` `feat(portal): ship stage-1 portal rollout batch`
- `a93af96` `docs: sync changelog and timeline for 2026-04-05 and 2026-04-06`
- Ringkasan kerja:
  - effective work 6 Apr diringkas ke satu commit batch portal yang benar-benar mengubah tree
  - changelog dan timeline 5-6 Apr ikut disinkronkan ke histori remote lewat commit docs terpisah
  - marker lama `033d03a -> 5f97ca6` dipindah ke branch backup karena seluruh tree sesudah
    `033d03a` identik

</details>

<details>
<summary>8 Apr 2026 - status remote</summary>

- Tidak ada commit branch baru di Git Rakhasa.
- Checkpoint restore workspace lokal lewat stash `1af7143` dan `501f745` tidak termasuk histori
  remote.

</details>

<details>
<summary>9 Apr 2026 - commit remote yang benar-benar tercatat</summary>

- `42ca21c` `feat(landing): upgrade hero section with GSAP animations and layout improvements`
- Ringkasan kerja:
  - hero diganti ke GSAP background loop
  - sprite animation MC dipasang
  - layout hero dan CTA diperbarui
  - badge store resmi dan cache-busting asset ditambahkan
  - animation guide dibuat
  - `frontend/animations/landing.js`, `docs/frontend/animation-guide.md`, dan
    `public/assets/characters/run/izan_run.gif` ditambahkan
  - `public/css/landing.css`, `public/index.html`, dan `public/js/landing-renderer.js` diperbarui
  - metadata branch ikut menulis `1.6.0-beta.4`; tag diselaraskan pada `10 Apr 2026`

</details>

<details>
<summary>10 Apr 2026 - status remote</summary>

- Ada satu commit dokumentasi rekonsiliasi histori yang dipush ke Git Rakhasa.
- Commit ini dipakai untuk menormalkan changelog/timeline agar histori 5 / 6 / 8 / 9 Apr terbaca
  jujur dan konsisten dengan branch remote.

</details>

## Sinkronisasi Commit, Tag, Push, dan Divergensi 29 Mar - 10 Apr 2026

- **29 Mar 2026**: commit `f885c96`
- **30 Mar 2026**: commit `1e676b0`, `f1b0e84`, `3da29bd`, `4212308`
- **1 Apr 2026**: commit `82ca855`
- **2 Apr 2026**: commit `c319c9c`, `f13464d`, `ff8be9e`, `24f4bff`
- **6 Apr 2026**: histori kanonik sesudah rewrite memakai `ad027a8` (portal batch) lalu
  `a93af96` (docs sync); marker lama `033d03a -> 5f97ca6` diarsipkan ke branch backup
- **8 Apr 2026**: checkpoint lokal `1af7143` / `501f745` (stash restore), tanpa commit branch
- **9 Apr 2026**: pushed branch update `42ca21c` di `origin/develop`; local-only commits
  `8b2b455` dan `68bfc48` muncul sesudah itu pada `develop`
- **10 Apr 2026**: backup branch dibuat, histori `develop` dinormalisasi, dan tag
  `v1.6.0-beta.4` dipindah ke `42ca21c`
- **Push bertahap ke `origin/develop` pada 2 Apr 2026**:
  `f885c96 -> 4212308 -> 82ca855 -> c319c9c -> f13464d -> ff8be9e -> 24f4bff`
- **Status audit sebelum rewrite 10 Apr 2026**:
  `develop` lokal berada pada state `ahead 2, behind 1` terhadap tip remote pre-rewrite
- **Tag yang dipush pada 2 Apr 2026**:
  `v1.5.0-beta.2`, `v1.5.0-beta.3`
- **Tag yang dinormalisasi pada 10 Apr 2026**:
  `v1.6.0-beta.4` dipindah ke `42ca21c`

## Ringkasan realisasi 28 Mar - 10 Apr 2026

| Tanggal    | Fokus utama                                                                                                                 | Output disetujui catat                                                                                                           |
| ---------- | --------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **28 Mar** | T02 draft tanpa owner; portal refocus; admin monitor; auth/OpenAPI cleanup; UI polish & aset; changelog **v1.5.0-beta.2**   | Halaman legal/help, launch-scope jujur, `/admin`, scrypt path, aset merek, changelog                                             |
| **29 Mar** | MCP analysis dan simulator backend game                                                                                     | `docs/notes_mcp_analysis.md`, `scripts/mcp-game-backend.js`, commit `f885c96`                                                    |
| **30 Mar** | Compliance docs batch, T03 struktur katalog awal, MCP editor follow-up, release **v1.5.0-beta.2**                           | `t02` risk boundary docs, `t03-catalog-source-of-truth.md`, `catalogIntegrity`, tag beta.2                                       |
| **1 Apr**  | Auth hardening, top-up modularization, admin shell alignment                                                                | `topup-ui`, `topup-utils`, hardening auth/backend, worklog/refinement docs, `82ca855`                                            |
| **2 Apr**  | Browser stabilization lintas halaman, release **v1.5.0-beta.3**, navbar shell/bootstrap/font stabilization, push branch/tag | fix landing/dashboard/admin, bump beta.3, stabilkan navbar shared shell dan font lokal, push `develop`, tag `v1.5.0-beta.2/.3`   |
| **3 Apr**  | Verifikasi reload-session browser, compaction landing desktop, dan refresh panduan Help publik                              | smoke Playwright auth/help, penutupan gap restore session lintas reload, landing `1090x768` lebih rapat, help lebih ringkas      |
| **4 Apr**  | Penyelesaian surface info page publik dan sinkronisasi changelog/timeline                                                   | quick nav/actions/matrix/FAQ/sidebar untuk help-legal, copy ID/EN lebih jelas, bug label status tertutup, marker beta.3 tetap    |
| **5 Apr**  | Simplifikasi landing command deck, kompresi flow copy, dan sinkronisasi marker **1.6.0-beta.3**                             | UI command deck lebih ringan, headline hero lebih stabil, release marker aktif tetap sinkron lintas package/OpenAPI/locale/smoke |
| **6 Apr**  | Implementasi portal resmi stage 1, migrasi 7 SKU game-source, order tracking, dan upgrade landing profesional               | route minimum hidup, order detail API aktif, landing branded lebih lengkap, verifikasi build/lint/test/audit tertutup            |
| **8 Apr**  | Recovery workspace lokal tanpa commit branch kanonik                                                                        | checkpoint stash `1af7143` / `501f745`, tidak ada push, T04 auth belum bergerak                                                  |
| **9 Apr**  | Divergensi hero antara Git Rakhasa dan branch lokal                                                                         | `origin/develop` maju ke `42ca21c`, lalu lokal menambah `8b2b455` dan `68bfc48` tanpa push atau tag resmi                        |
| **10 Apr** | Audit histori, changelog, timeline, rewrite `develop`, dan parity tag                                                       | backup branch histori lama, normalisasi commit kanonik 6 Apr, normalisasi dokumen, dan retag `v1.6.0-beta.4` ke `42ca21c`        |

**Versi:** pembaruan **28–30 Mar 2026** tetap berada di release **`1.5.0-beta.2`**. Marker baru **`1.5.0-beta.3`** dipotong pada **2 Apr 2026** dan tetap dipakai sampai sinkronisasi landing, help/legal, timeline, serta portal stage 1 pada **6 Apr 2026** tanpa bump versi tambahan.

## Sinkronisasi Realisasi 2 Mei 2026

Pekerjaan yang tercatat selesai pada working tree:

- Halaman Help dibersihkan dari seluruh konten dan hanya menyisakan judul "Pusat Bantuan".
- Script console log ditambahkan ke [help.html](../public/help.html) untuk melacak posisi background setiap detik dengan penghitung waktu.
- Background Help ([bg-help-parallax.png](../public/assets/background/bg-help-parallax.png)) diresize dari 1254x1254 menjadi 1024x1024 agar sinkron dengan jarak animasi CSS (1024px), menghilangkan efek lompatan/reset visual yang terjadi setiap 32 detik.
- Analisis komparatif dilakukan untuk membandingkan behavior animasi background antara halaman Home (`bg-parallex-1.png` 1024x1024) dan Help (`bg-help-parallax.png` 1254x1254), mengidentifikasi ketidaksesuaian ukuran gambar sebagai akar masalah reset visual.
- Versi tetap di **`1.7.0-beta.1`** tanpa bump marker baru.

| Task                             | Status    | Durasi aktif | Milestone                                                                         |
| -------------------------------- | --------- | ------------ | --------------------------------------------------------------------------------- |
| Help Page Content Cleanup        | Completed | 1 hari aktif | Seluruh konten Help dihapus, menyisakan hanya judul dan pesan placeholder         |
| Background Animation Debug       | Completed | 1 hari aktif | Console log tracking posisi background dengan penghitung detik                    |
| Help Background Resize & Sync    | Completed | 1 hari aktif | Resize gambar Help ke 1024x1024, eliminasi lompatan visual reset animasi          |
| Home vs Help Background Analysis | Completed | 1 hari aktif | Identifikasi root cause reset visual: mismatch ukuran gambar vs jarak animasi CSS |

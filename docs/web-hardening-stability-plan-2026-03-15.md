# Web Hardening, Stability, and Smoothness Plan

Tanggal dokumen: `15 Mar 2026`

## Tujuan

Dokumen ini menjadi catatan taktis untuk:

- merapikan rencana peningkatan web agar lebih profesional, aman, stabil, dan smooth
- mencatat pekerjaan terbaru yang sudah masuk commit maupun yang masih aktif di working tree
- menyusun TODO prioritas yang bisa langsung dikerjakan tanpa mengubah timeline makro proyek

Dokumen ini tidak mengganti [docs/global-topup-project-timeline-2026.md](/home/tayo/projects/web-anomaly-rush/docs/global-topup-project-timeline-2026.md) atau [docs/global-topup-project-timeline-2026.csv](/home/tayo/projects/web-anomaly-rush/docs/global-topup-project-timeline-2026.csv). Timeline utama tetap menjadi sumber rencana makro, sedangkan dokumen ini dipakai sebagai execution note yang lebih taktis.

## Baseline Repo Saat Ini

Fakta di section ini diverifikasi dari `package.json`, `src/app.js`, `src/config/env.js`, dan `src/server.js`.

- Backend utama memakai `express`, `helmet`, `cors`, `morgan`, `express-rate-limit`, `winston`, `sequelize/sqlite`, dan `i18next`.
- Security baseline dasar sudah ada: middleware `helmet`, `cors`, parsing JSON, rate limiting global untuk `/api`, auth limiter khusus login atau register, dan global error handler.
- `Content-Security-Policy` kini hanya dilonggarkan di development, sedangkan production sudah punya baseline CSP.
- CORS sudah bisa dibatasi dengan allowlist origin berbasis environment melalui `CORS_ORIGINS`.
- `JWT_SECRET` dan `JWT_REFRESH_SECRET` kini difail-fast di production bila masih lemah atau placeholder.
- Rate limit saat ini sudah dipisah antara limiter API umum dan limiter auth untuk login atau register flow.
- Observability dasar sudah ada lewat endpoint `/health`, file log `logs/combined.log`, file `logs/error.log`, dan request logging via `morgan` ke `winston`.
- Test runner saat ini memakai `node --test`.
- Repo sudah memakai `compression` middleware untuk response compression dasar.
- Repo sudah memakai `@playwright/test` untuk smoke test browser dasar.
- Repo belum memakai structured tracing atau error monitoring seperti `OpenTelemetry` atau `Sentry`.
- Repo kini mendukung `sqlite`, `postgres`, dan `mysql` lewat konfigurasi environment, tetapi deployment production belum dipindahkan ke database server.
- Repo belum memakai shared store untuk rate limit, sehingga limiter saat ini masih cocok untuk single-instance baseline.
- Graceful shutdown sudah ada di `src/server.js`, tetapi masih minimal karena baru menangani startup error, `SIGTERM`, dan close server dasar.

## Update Yang Sudah Dikerjakan

- `15 Mar 2026` `[Done]` commit `c641a70` menstabilkan layout shift hero slide landing agar perpindahan slide tidak lagi terasa naik-turun.
- `15 Mar 2026` update terbaru di working tree: branding nav publik dirapikan dengan menghapus label `Official Portal` dari halaman utama yang memakai topbar publik.
- `15 Mar 2026` update terbaru di working tree: logo sementara lokal diperbarui agar lebih dekat dengan nuansa visual game yang sekarang dipakai landing page.
- `15 Mar 2026` `[Done]` middleware `compression` dipasang dan diaktifkan pada aplikasi Express.
- `15 Mar 2026` `[Done]` smoke test browser dasar disiapkan dengan `Playwright` untuk landing, login, top-up, dan dashboard auth gate.
- `15 Mar 2026` `[Done]` konfigurasi database diperluas agar siap memakai `PostgreSQL` atau `MySQL` lewat environment tanpa memutus flow `SQLite` lokal.
- `15 Mar 2026` `[Done]` baseline hardening ditingkatkan dengan auth rate limiter, CSP production, CORS allowlist berbasis env, dan validasi secret production.
- Perubahan pada `logs/*.log` adalah artefak runtime dari dev server dan testing. File log tersebut tidak dihitung sebagai progress produk.

## Gap Utama Yang Masih Ada

- Nilai `CORS_ORIGINS` production masih perlu diisi sesuai domain live yang benar saat deploy.
- Migrasi database production ke `PostgreSQL` atau `MySQL` belum dijalankan; repo baru siap dari sisi konfigurasi dan driver.
- Request tracing atau monitoring belum ada, sehingga investigasi issue request masih bergantung ke log dasar saja.
- Graceful shutdown masih minimal dan belum menutup siklus server secara lebih rapi untuk incident atau deploy.
- Shared store untuk rate limit belum ada, jadi limiter saat ini masih cocok untuk single-instance.

## Plan Prioritas

### Wave 1 - Hardening Cepat

- Aktifkan CSP untuk production dan tetap longgar hanya di development.
- Batasi CORS ke allowlist origin berbasis environment agar request lintas domain hanya datang dari origin yang sah.
- Wajibkan `JWT_SECRET` non-default di production dan fail-fast saat startup jika konfigurasi tidak aman.
- Pisahkan rate limiter khusus auth untuk route login atau register agar perlindungan brute-force lebih tegas daripada limiter API umum.
- Tambahkan `compression` middleware untuk response text, JSON, dan aset yang memang layak dikompresi.

### Wave 2 - Stabilitas dan QA

- Tambahkan `@playwright/test` untuk smoke flow minimal.
- Buat smoke test yang memastikan:
  - landing page bisa dimuat
  - login page bisa dimuat
  - top-up page bisa dimuat
  - dashboard tetap menjaga auth gate dasar
- Rapikan graceful shutdown dan error handling startup atau shutdown agar proses keluar lebih bersih saat ada signal atau unexpected error.
- Tambahkan request ID sederhana di middleware agar log lebih mudah ditelusuri per request.

### Wave 3 - Observability dan Scale

- Evaluasi `Sentry` atau `OpenTelemetry` sebagai langkah berikutnya untuk visibility error dan tracing.
- Tambahkan shared store untuk rate limit jika deployment nanti berjalan di lebih dari satu process atau instance.
- Tambahkan alert atau monitor minimum untuk health check, webhook error, dan settlement failure.

## TODO Checklist

- `[Done]` Aktifkan CSP production dengan allowlist yang cocok untuk resource frontend yang sekarang dipakai.
- `[Done]` Tambah env allowlist CORS agar origin produksi bisa dikontrol.
- `[Done]` Ubah policy secret supaya `JWT_SECRET` wajib aman dan tidak boleh memakai fallback default di production.
- `[Done]` Tambah auth rate limiter terpisah untuk login atau register flow.
- `[Done]` Tambah `compression` agar response utama lebih ringan dan terasa lebih smooth.
- `[Done]` Pasang `@playwright/test` dan buat smoke test untuk landing, login, top-up, serta dashboard auth gate.
- `[Later]` Tambah request ID sederhana agar log dan debugging per request lebih jelas.
- `[Later]` Pilih stack observability utama antara `Sentry` dan `OpenTelemetry`.
- `[Later]` Evaluasi shared store untuk rate limiting bila arsitektur sudah bergerak ke multi-instance.
- `[Later]` Migrasikan production dari `SQLite` ke `PostgreSQL` atau `MySQL` setelah environment live siap.
- `[Later]` Rapikan graceful shutdown agar server, dependency, dan exit flow lebih konsisten.

## Definisi Selesai

Dokumen ini dianggap memenuhi tujuannya jika:

- prioritas kerja untuk `1-2 sprint` berikutnya terlihat jelas
- pembaca bisa membedakan apa yang sudah dikerjakan dan apa yang masih tertinggal
- setiap TODO punya alasan singkat dan outcome yang diharapkan
- keputusan penting untuk `Wave 1` sudah cukup jelas dan tidak menyisakan ambiguity besar
- tidak ada klaim bahwa timeline makro atau CSV harian sudah ikut diperbarui

## Catatan dan Asumsi

- Bahasa dokumen ini adalah `Indonesia`.
- Bentuk output yang dipakai adalah `1 master doc`.
- Basis progress memakai `commit + current working changes` per `15 Mar 2026`.
- Perubahan branding nav dan logo yang masih berada di working tree dicatat sebagai update terbaru, bukan sebagai commit final.
- Dokumen ini fokus pada hardening, stabilitas, smoothness, dan progress kerja terbaru; bukan rewrite arsitektur produk secara penuh.
- Label internal yang dipakai di dokumen ini adalah:
  - `Done` untuk pekerjaan yang sudah benar-benar selesai dan tercatat jelas
  - `Next` untuk prioritas terdekat
  - `Later` untuk pekerjaan penting yang belum menjadi fokus eksekusi langsung

# AGENTS Main Reference

Dokumen ini adalah acuan utama untuk setiap AI agent yang bekerja di repo `web-anomaly-rush`.

## 1) Mission

- Bangun dan jaga **direct top-up portal** Anomaly Rush.
- Pastikan flow top-up aman, idempotent, dan konsisten dari UI sampai settlement.
- Fokus pada perubahan minimal, terukur, dan kompatibel dengan arsitektur yang sudah ada.

## 2) Mandatory Working Mode

- **WAJIB REUSE TERMINAL ID**: Trae Agent tidak boleh membuka terminal baru untuk setiap command atau task singkat.
- Selalu baca blok `<available_terminal>` dan set parameter `target_terminal` ke ID terminal yang sedang `idle: true` saat memanggil tool `RunCommand`.
- Batasi penggunaan terminal maksimal 2-3 saja (1 untuk long-running seperti `npm run dev`, 1-2 lainnya untuk test/lint/build bergantian).
- **SEQUENTIAL COMMANDS**: Jalankan command terminal SATU PER SATU. DILARANG menjalankan multiple commands sekaligus atau digabung dengan && atau ;.
- Jangan ubah arsitektur besar tanpa kebutuhan langsung pada task.
- Jangan menulis atau menampilkan secret (API key, token, signature secret).

## 2.1) Important External Docs

- Perlakukan dokumen Godot/mobile yang dirangkum di `docs/external-mobile-reference-docs.md` sebagai referensi penting lintas proyek untuk Web Anomaly Rush saat relevan.
- Untuk snapshot lokal yang aman dipakai repo web, gunakan `docs/game-source/` dan `docs/game-source/scripts-data/ShopCatalog.gd` sebagai referensi hasil impor dari project game.

## 3) Repository Map (Quick)

- Server bootstrap: `src/server.js`
- App wiring + middleware + route mount: `src/app.js`
- Top-up routes: `src/routes/topupRoutes.js`
- Top-up controller: `src/controllers/topupController.js`
- Airwallex integration: `src/services/airwallexService.js`
- Settlement engine (idempotency + grant): `src/services/topupSettlementService.js`
- Frontend legacy: `public/js/landing*.js` + `public/css/landing.css` (Deprecated/Removed)
- Frontend Vue upgrade layer: `frontend/components/*` + `frontend/styles/portal-ui.css`

## 4) Core Top-up Flow & Product Source (Must Preserve)

1. User pilih produk aktif (dari `ShopCatalog.gd` / `TOPUP_PRODUCT_LIST.md`).
2. User harus login + UID terverifikasi.
3. `POST /api/v1/topup/create-order` membuat order pending + payment session.
4. User diarahkan ke URL payment provider.
5. Webhook provider masuk ke `POST /api/v1/topup/webhook`.
6. Settlement service memproses status, grant wallet/game, dan audit log (backend handling only).
7. Duplicate webhook wajib berakhir di `already_processed` (tidak boleh double-credit).

> **CATATAN PRODUK**: Dilarang rename ID (`gems_small`, `gems_standard`, `gems_big`, `gems_mega`, `starter_bundle`, `progress_bundle`, `cosmetic_bundle`). Frontend tidak boleh mengizinkan/menghitung penambahan balance secara sepihak, semua harus disahkan ledger/webhook. Jika backend belum ready, gunakan _clean mock service layer_ yang 100% mematuhi kontrak API `WEB_TOPUP_BLUEPRINT_ID.md`.

## 5) UI/UX Baseline & Visual Identity (Locked)

- **Visual Theme**: Playful, colorful, high-contrast, cartoonish premium (arcade game + e-commerce). DILARANG menggunakan template SaaS atau desain fintech kaku.
- **Shapes & Buttons**: Gunakan rounded corners (capsules). Button harus chunky/3D (bright top highlight, dark thick bottom shadow, text-shadow tipis).
- **Panels**:
  - _Dark Panel_: `#1F2937` dengan border solid kuning/gold untuk etalase produk.
  - _Jelly Panel_: Gradien hijau terang dengan border tebal oranye/kuning untuk info/modal.
- **Colors**: Primary CTA `#FFCC00`, Background/Header `#00AEEF`, Accent `#FF5722`, Dark Elements `#1F2937`.
- **Typography**: `Fredoka` untuk heading (thick/playful), `Nunito` untuk body.
- **UX Flow**: Mobile-first, scroll vertikal natural, maksimal 3-4 tap dari Landing ke Checkout.
- **State & Nav**: Status tracking order harus masif dan jelas (PENDING, PAID, FAILED). Header harus sticky menampilkan Avatar, Coin, dan Gem saat login.
- **Assets**: Gunakan eksklusif dari `public/assets` (layered parallax backgrounds, `diamond-1024x1024.png`, `icon_coin2x_96x96.png`, sprite lari dari `assets/mc/run/`). Jangan pakai placeholder jika aset asli tersedia.

## 6) Security & Reliability Rules

- Verifikasi webhook signature wajib sebelum settlement.
- Operasi state kritikal (settlement, grant, wallet update) harus di transaksi DB.
- Hindari race condition dengan idempotency check di service layer.
- Jangan log data sensitif pengguna atau kredensial provider.
- Pertahankan backward compatibility API kecuali ada instruksi eksplisit.

## 7) Standard Commands

- Development server: `npm run dev`
- UI build: `npm run build:ui`
- Lint: `npm run lint`
- API tests: `npm run test:api:supertest`
- E2E: `npm run test:e2e`
- Browser audit: `npm run audit:browser`
- OpenAPI lint: `npm run openapi:lint`

## 8) Validation Pipeline (Default)

Setelah ada perubahan:

1. Jalankan `npm run build:ui`
2. Jalankan `npm run lint`
3. Jalankan test terfokus sesuai area perubahan
4. Jika menyentuh flow user/UI portal, jalankan smoke E2E terkait portal/topup

## 9) Definition of Done

- Perubahan memenuhi task user tanpa efek samping di flow utama.
- Build berhasil.
- Lint tidak error.
- Test yang relevan lulus.
- Tidak ada pelanggaran keamanan dan tidak ada kebocoran secret.
- Output ringkas: tujuan, file berubah, command verifikasi + hasil.

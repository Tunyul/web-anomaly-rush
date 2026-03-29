# Analisis Ketersediaan MCP dan Skala Kebutuhan Tools Web Anomaly Rush

## 1. Status Ketersediaan Saat Ini (Tervalidasi)

Ekosistem pengembangan saat ini bergantung pada dua jenis MCP dan librari dasar.

**Custom Local MCP Scripts (Siap Pakai untuk Fase 2+):**

- `mcp:env-check`: Validasi variabel lingkungan peluncuran otomatis
- `mcp:db-reset`: Utilitas reset status database (khusus mode development)
- `mcp:git-info`: Pemeriksaan status repositori
- `mcp:api-list`: Referensi cepat rute API (dari OpenAPI/Swagger)
- `mcp:logs`: Streaming log pengembangan secara real-time (`winston`/`morgan`)

**Server MCP Pihak Ketiga (Terkonfigurasi di `.vscode/mcp.json` & `package.json`):**

- `@playwright/mcp`: Untuk agen mengeksekusi _smoke-check_ pada UI portal, layout navigasi, dan flow top-up.
- `@eslint/mcp` & `chrome-devtools-mcp`: Analisa dan perbaikan debugging tingkat lanjut.

**Librari Utama Transaksi & Pemantauan:**

- Pengelolaan status: `Sequelize` & `Umzug` (ORM dan Migrasi).
- Transaksi pembayaran: Simulasi Airwallex (`src/services/airwallexService.js`).
- Observabilitas (Disiapkan): `@sentry/node`, `@opentelemetry/*`.

## 2. Kekurangan & Tools yang Harus Ditambahkan (Untuk Fase 3 - Produksi)

Untuk mempercepat fase integrasi Game Backend riil, penyelesaian Airwallex, dan stabilitas transaksional, berikut tambahan spesifik yang diperlukan:

### A. Database Inspector MCP (Mendesak)

- **Komponen:** `postgres-mcp` atau ekstensi `sqlite-mcp` server.
- **Rasional:** Seiring dengan semakin kompleksnya mesin _settlement_ antara transaksi gantung, pesanan dibatalkan, atau perlu `manual_review`, AI Agent memerlukan MCP basis data untuk dapat melakukan kueri status ke tabel `TopupTransaction`, `Wallet`, dan `GrantLedger` secara langsung tanpa harus membuat custom skrip Node.js berulang kali.

### B. Local Webhook Tunneling (Fase 4 - Airwallex Integrasi Riil)

- **Komponen:** `ngrok`, `localtunnel`, atau `cloudflared`.
- **Rasional:** Endpoint `/api/v1/topup/webhook/airwallex` harus divalidasi dengan tanda tangan (signature) aslinya menggunakan kredensial langsung. Simulator lokal tidak dapat sepenuhnya memvalidasi _header signature_ (misal: `x-awx-signature`) dari gateway perbankan publik.

### C. Game Backend Lifecycle MCP (Fase 6 - Integrasi UID & API Game Server)

- **Komponen:** Custom MCP script (`mcp:game-simulator`).
- **Rasional:** Servis sinkronisasi (`gameBackendService.js` dan `gameUidService.js`) saat ini hanya memanfaatkan instan `stub`. Harus ada satu MCP Command yang dapat membuat respons dinamis (mensimulasikan server terputus `503`, tantangan validasi salah `400`, latensi jaringan lambat `>5s`) agar flow penolakan _checkout_ berjalan konsisten pada tingkat portal UI.

### D. GitLab MCP (Ditunda, Fase 14 UAT & Pipeline)

- Sesuai dengan spesifikasi dokumentasi `vscode-mcp-setup.md`, integrasi `gitlab-mcp` sebaiknya baru dipasang jika _Runner_ CI telah aktif (karena `RUN_GITLAB_CI=1` masih opt-in lokal) guna memantau issue pipeline secara langsung.

## 3. Keputusan Eksekusi

1. Lanjutkan penggunaan `@playwright/mcp` untuk memvalidasi pembaruan katalog SKU dan motif _Diamond_ pada dashboard.
2. Tambahkan **Database MCP** ke dalam `.vscode/mcp.json` sehingga inspeksi manual Ledger tidak bergantung murni pada _console.log_.
3. Siapkan infrastruktur tunneling lokal untuk menyuntik _payload webhook_ secara nyata.

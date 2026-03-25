# VS Code MCP Setup

Dokumen ini menjelaskan MCP server yang direkomendasikan untuk workflow repo ini di VS Code.

## Yang Diaktifkan Sekarang

Workspace ini sekarang menyediakan satu MCP server di [`.vscode/mcp.json`](../.vscode/mcp.json):

- `playwright`

Alasan dipilih:

- paling relevan untuk kebutuhan saat ini
- membantu AI agent mengecek browser flow dan UI lebih langsung
- cocok untuk validasi landing, login, top-up, dashboard, dan responsive behavior
- tidak membutuhkan integrasi SaaS tambahan atau token khusus untuk baseline awal

## Konfigurasi Yang Dipakai

Server ini sekarang dipin ke package lokal yang sudah terpasang di repo, lalu dijalankan lewat `npx`:

```json
{
  "servers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["playwright-mcp"]
    }
  }
}
```

Package yang sudah terpasang saat ini:

- `@playwright/mcp`
- browser `Chromium` untuk Playwright

## Cara Pakai Di VS Code

1. Buka workspace ini di VS Code.
2. Jalankan command `MCP: Open Workspace Folder Configuration` jika ingin melihat konfigurasi.
3. Saat VS Code mendeteksi server baru, review trust prompt lalu izinkan server jika kamu percaya.
4. Setelah server aktif, tools Playwright akan tersedia untuk chat/agent yang mendukung MCP di VS Code.

Kalau kamu ingin mengecek executable-nya dari terminal, bisa pakai:

```bash
npm run mcp:playwright -- --help
```

## Kapan Ini Berguna

Gunakan MCP ini saat kamu ingin:

- mengecek halaman lokal tanpa kirim screenshot manual terus-menerus
- memvalidasi layout mobile atau responsive behavior
- mengetes navigasi landing dan flow auth dari browser
- membantu smoke-check UI sebelum commit

## Kenapa GitLab MCP Belum Diaktifkan

GitLab MCP memang menarik untuk issue, merge request, dan pipeline, tetapi belum dijadikan default di repo ini karena biasanya butuh kesiapan instance dan fitur GitLab yang lebih spesifik.

Kalau nanti benar-benar dibutuhkan, GitLab MCP bisa ditambahkan sebagai konfigurasi terpisah setelah:

- kebutuhan aksesnya jelas
- instance GitLab yang dipakai memang siap
- alur autentikasinya tidak menambah kebingungan untuk workflow harian

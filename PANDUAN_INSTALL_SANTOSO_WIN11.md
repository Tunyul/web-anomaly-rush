# Panduan Install Santoso Agentic AI di Windows 11 (Node.js Terminal)

Panduan lengkap dan siap copy-paste untuk menginstall opencode + model Santoso di laptop Windows 11 menggunakan **Node.js REPL terminal** (terminal yang muncul saat buka Node.js).

---

## Prerequisites

- **Node.js LTS** (versi terbaru, sudah terinstall) — https://nodejs.org/
- **API Key Santoso** — pastikan sudah ada

---

## STEP 1: Buka Terminal Node.js

1. Tekan **Win + R** atau buka Start Menu
2. Cari dan buka **Node.js command prompt** (atau ketik `node` di CMD biasa)
3. Harus muncul welcome message seperti:
   ```
   Welcome to Node.js v26.2.0.
   Add "--experimental-modules" to enable experimental ES Modules.
   Type ".help" for more options.
   >
   ```

---

## STEP 2: Keluar dari Node.js REPL ke CMD

Kalau kamu masih di dalam **Node.js REPL** (tampilannya `>`), ketik:

```
.exit
```

Ini akan keluar dari REPL dan masuk ke **Command Prompt biasa**.

---

## STEP 3: Set API Key

Copy-paste satu baris ini (ganti `<API-KEY-MU>` dengan key asli):

```cmd
setx KHRISNA_API_KEY "<API-KEY-MU>"
```

> 💡 Perintah `setx` menyimpan API key secara permanen untuk semua terminal session.

---

## STEP 4: Install opencode (Santoso Agentic AI)

Copy-paste satu baris ini:

```cmd
npm install -g @anomalyco/opencode
```

Tunggu hingga proses download dan instalasi selesai.

### Verifikasi Install opencode

```cmd
opencode --version
```

Harus muncul nomor versi opencode.

---

## STEP 5: Buat Konfigurasi opencode

**Buat folder:**

```cmd
mkdir %USERPROFILE%\.config\opencode
```

**Cek apakah folder sudah ada:**

```cmd
dir %USERPROFILE%\.config\opencode
```

**Buka Notepad dan buat file opencode.json (cara paling aman):**

```cmd
notepad %USERPROFILE%\.config\opencode\opencode.json
```

Nanti muncul **Notepad**. Copy-paste JSON ini di dalamnya:

```json
{
  "model": "khrisna/Santoso",
  "small_model": "khrisna/Santoso",
  "provider": {
    "khrisna": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Khrisna AI",
      "options": {
        "baseURL": "https://api.khrisna.ai/v1",
        "apiKey": "{env:KHRISNA_API_KEY}"
      },
      "models": {
        "Santoso": {
          "name": "Santoso"
        }
      }
    }
  },
  "permission": {
    "edit": "ask",
    "bash": "ask"
  },
  "watcher": {
    "ignore": [
      "node_modules/**",
      ".git/**",
      "dist/**",
      "build/**",
      "test-results/**",
      "playwright-report/**",
      "logs/**"
    ]
  }
}
```

Lalu klik **File → Save** (atau Ctrl+S).

---

## STEP 6: Verifikasi Semua Sudah OK

Copy-paste semua baris ini sekaligus di terminal Node.js/CMD:

```cmd
node --version
npm --version
opencode --version
dir %USERPROFILE%\.config\opencode\opencode.json
```

Harus muncul output seperti:

```
v26.x.x        (atau versi Node.js lainnya)
10.x.x+
x.x.x          (versi opencode)
 Volume in drive C is Windows
 Directory of C:\Users\<nama-user>\.config\opencode

 05/28/2024  <time>         <jumlah> opencode.json
               1 File(s)      <jumlah> bytes
               0 Dir(s)
```

---

## STEP 7: Jalankan opencode + Santoso

Copy-paste satu baris ini:

```cmd
opencode
```

Interface terminal akan muncul dan terhubung ke model **Santoso** melalui `https://api.khrisna.ai/v1`.

> ⏳ **Loading pertama kali** mungkin lebih lama karena perlu download cache. Setelah itu langsung cepat.

---

## Troubleshooting

### Error: "model tidak ditemukan" atau connection error

- Pastikan **API key sudah benar** di environment variable
- Pastikan internet stabil
- Cek apakah `https://api.khrisna.ai/v1` bisa diakses dari browser

### Error: "npm not found" saat install opencode

- Node.js belum terinstall dengan benar
- **Restart terminal**, lalu coba lagi
- Atau **restart laptop**

### Error: Permission denied

- Buka terminal sebagai **Administrator** (klik kanan → Run as Administrator)

### Error: API key tidak valid

- Cek kembali API key di environment variable
- Pastikan tidak ada spasi berlebih
- Jalankan ulang: `setx KHRISNA_API_KEY "<API-KEY-MU>"`

### opencode tidak bisa dijalankan setelah install

- Pastikan npm global bin directory sudah di PATH
- Jalankan:

```cmd
npm root -g
```

Pastikan path output sudah ada di Environment Variable **PATH** Windows.

---

## Ringkasan Cepat (Copy-Paste All-in-One)

Kalau mau langsung copy-paste semua sekaligus, buka **Node.js terminal** dan jalankan:

```cmd
:: 1. Set API Key
setx KHRISNA_API_KEY "<API-KEY-MU>"

:: 2. Install opencode
npm install -g @anomalyco/opencode

:: 3. Buat folder config
mkdir %USERPROFILE%\.config\opencode

:: 4. Buka Notepad untuk buat file opencode.json (paste JSON manual)
notepad %USERPROFILE%\.config\opencode\opencode.json

:: Setelah save di Notepad, jalankan:
:: 5. Jalankan opencode
opencode
```

> ⚠️ **Jangan lupa ganti** `<API-KEY-MU>` dengan API key kamu!

---

## File Konfigurasi yang Sudah Siap Pakai

Tersedia di repo project ini:

- **`opencode.json`** — konfigurasi utama project (model, provider, permission)
- **`.opencode/opencode.json`** — konfigurasi plugin dan watcher

---

**SELAMAT MENGGUNAKAN SANTOSO AGENTIC AI!** 🚀

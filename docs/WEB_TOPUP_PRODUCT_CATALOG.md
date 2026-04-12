# Web Top-up Product Catalog Contract

Dokumen ini adalah **Source of Truth** untuk semua produk top-up yang ditampilkan di Web Anomaly Rush Portal. Data ini disinkronkan langsung dari katalog game Godot (`ShopCatalog.gd`).

## 1. Daftar Produk Aktif (Stage 1)

| Product ID        | Display Name       | Price (IDR) | Category | Grant Logic (Backend)                                      |
| :---------------- | :----------------- | :---------- | :------- | :--------------------------------------------------------- |
| `gems_small`      | Pouch of Gems      | 15.000      | Currency | +100 Gems                                                  |
| `gems_standard`   | Bag of Gems        | 45.000      | Currency | +330 Gems (Bonus 10%)                                      |
| `gems_big`        | Chest of Gems      | 99.000      | Currency | +950 Gems (Bonus 25%)                                      |
| `gems_mega`       | Vault of Gems      | 199.000     | Currency | +2500 Gems (Bonus 35%)                                     |
| `starter_bundle`  | Newbie Pack        | 29.000      | Bundle   | +1000 Coins, +100 Gems, +2 Magnets, +1 Shield, +1 x2 Coin  |
| `progress_bundle` | Speed Runner Pack  | 59.000      | Bundle   | +2500 Coins, +250 Gems, +3 Magnets, +2 Shields, +2 x2 Coin |
| `cosmetic_bundle` | Style Starter Pack | 49.000      | Bundle   | +1500 Coins, +200 Gems, +2 Shields                         |

## 2. Frontend Data Contract (JSON)

Frontend web akan menggunakan format berikut untuk merender kartu produk di halaman Landing dan Store:

```json
{
  "id": "gems_small",
  "name": "Pouch of Gems",
  "price_display": "Rp 15.000",
  "currency_code": "IDR",
  "price_amount": 15000,
  "category": "gems",
  "icon_path": "/assets/products/diamond-1024x1024.png",
  "description": "A small pouch of gems for urgent upgrades.",
  "is_featured": false,
  "grant_summary": "+100 Gems"
}
```

## 3. Backend Settlement Logic

Ketika webhook dari Airwallex diterima, `topupSettlementService.js` akan memetakan `product_id` ke logika grant berikut:

### A. Currency Grants

Jika kategori adalah `gems`, backend akan menambahkan jumlah gem ke `player_wallet` atau `user_balance`.

### B. Bundle Grants

Jika kategori adalah `bundle`, backend akan melakukan multi-grant:

1.  **Coins:** Ditambahkan ke balance koin player.
2.  **Gems:** Ditambahkan ke balance gem player.
3.  **Power-ups:** Ditambahkan ke inventory item player (Magnet, Shield, Double Coin).

## 4. Asset Mapping

Untuk menjaga konsistensi visual "Brainrot/Arcade", gunakan aset berikut dari folder `public/assets`:

- **Primary Icon:** `/assets/products/diamond-1024x1024.png` (Untuk semua produk berbasis Gem).
- **Bundle Icons:** Gunakan kombinasi ikon power-up dari `/assets/icons/` (e.g., `icon_magnet_v1_96x96.png`, `icon_shield.png`).
- **Character Sprite:** `/assets/characters/run/izan_run0005.png` (Untuk ilustrasi di lane "Game World").

## 5. Idempotency & Security Rules

1.  **Unique Transaction ID:** Setiap grant harus dikaitkan dengan `transaction_id` unik dari payment gateway.
2.  **No Double Grant:** Jika `transaction_id` sudah pernah diproses, settlement service wajib mengembalikan status `already_processed` tanpa mengubah balance player.
3.  **UID Verification:** Sebelum order dibuat, UID player harus diverifikasi kepemilikannya melalui challenge-response mechanism.

---

_Last Updated: 12 April 2026_
_Status: Stage 1 Live_

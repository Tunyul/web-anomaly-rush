# T03 Catalog — Source of Truth (Phase 1)

Tanggal catat: `30 Mar 2026`

Dokumen ini mengunci **struktur katalog awal** untuk web checkout dan grant engine. Detail **pricing matrix**, **aturan bonus first-time**, dan **mapping status provider** dilanjutkan di jadwal `1–3 Apr 2026`.

## Sumber kode (wajib selaras)

| Lapisan                | File                                         | Peran                                                                                                         |
| ---------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Daftar produk checkout | `src/utils/products.js`                      | `id`, nama tampilan, harga IDR, `amount` (nilai utama untuk currency = diamond), `category`, label `bonus` UI |
| Mapping grant / engine | `src/utils/skuMapper.js`                     | `engineSku`, `type`, `baseAmount`, `baseBonus`, `firstTimeBonus`                                              |
| Integritas             | `src/utils/catalogIntegrity.js`              | `validateCatalogAlignment()` — dipakai `test/catalog.test.js`                                                 |
| API katalog            | `GET /api/v1/products` → `productController` | Mengembalikan isi `products.js`                                                                               |

## Matriks produk Phase 1

| `id`             | Nama (checkout)    | Harga IDR | `category`   | `engineSku`                   | Catatan grant                                                                  |
| ---------------- | ------------------ | --------- | ------------ | ----------------------------- | ------------------------------------------------------------------------------ |
| `diamond_100`    | 100 Diamond Pack   | 15 000    | currency     | `engine_pack_scout`           | Base 100 diamond; bonus engine via mapper                                      |
| `diamond_550`    | 550 Diamond Pack   | 75 000    | currency     | `engine_pack_field`           | Base 550 + `baseBonus` 50                                                      |
| `portal_pass`    | Portal Pass        | 99 000    | subscription | `engine_sub_portal_monthly`   | Tidak menambah saldo diamond lewat `baseAmount`                                |
| `rift_vip`       | Rift VIP           | 149 000   | subscription | `engine_sub_rift_vip`         | Sama                                                                           |
| `clean_run`      | Clean Run (No Ads) | 29 000    | utility      | `engine_unlock_no_ads`        | Sama                                                                           |
| `bundle_starter` | Starter Burst      | 89 000    | bundle       | `engine_bundle_starter_burst` | `products.amount` = 1 (satu paket); diamond grant dari mapper `baseAmount` 200 |

## Aturan selarasan

1. Setiap `id` di `products.js` **harus** punya kunci sama di `SKU_MAP`.
2. `products[].category` **harus** sama dengan `SKU_MAP[].type`.
3. Kolom **`amount`** di `products.js` untuk paket non-currency adalah **placeholder tampilan / unit count**, bukan jumlah diamond; jumlah currency yang digrant mengikuti **`getEngineSkuMapping`** (dan metadata order).
4. Flag **first-time bonus** (`firstTimeBonus` di mapper) belum dikaitkan ke histori pembelian di settlement; hingga itu siap, settlement memanggil mapper dengan `isFirstTime = false` (bonus = `baseBonus`).

## OpenAPI

Schema `ProductResponse` dan contoh `CreateOrderRequest.product_id` memakai id **`diamond_100`** (bukan placeholder `gem_*`).

## Penyesuaian berikutnya (jadwal T03)

- **1 Apr:** matrix harga dan bonus publikasi vs promo
- **2 Apr:** status order internal ↔ event Airwallex
- **3 Apr:** penutupan metadata checkout di backend + env launch-scope produk bila perlu

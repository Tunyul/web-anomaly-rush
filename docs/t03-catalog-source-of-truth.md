# T03 Catalog — Source of Truth (Phase 1)

Tanggal catat awal: `30 Mar 2026`  
Tanggal tutup T03: `2 Apr 2026`

Dokumen ini sekarang mengunci **struktur katalog**, **pricing rule**, **currency rule**, **bonus publication rule**, **live catalog boundary**, **provider status map**, dan **checkout metadata snapshot** untuk checkout Phase 1.

## Sumber kode (wajib selaras)

| Lapisan                | File                                         | Peran                                                                                                                |
| ---------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Daftar produk checkout | `src/utils/products.js`                      | `id`, nama tampilan, harga IDR, `amount` tampilan, `category`, label bonus UI                                        |
| Mapping grant / engine | `src/utils/skuMapper.js`                     | `engineSku`, `type`, `baseAmount`, `baseBonus`, `firstTimeBonus`                                                     |
| Policy T03             | `src/utils/catalogPolicy.js`                 | Merge katalog + mapper + launch scope menjadi source of truth runtime untuk live catalog, pricing, bonus, map status |
| Integritas             | `src/utils/catalogIntegrity.js`              | `validateCatalogAlignment()` — dipakai `test/catalog.test.js`                                                        |
| API katalog            | `GET /api/v1/products` → `productController` | Mengembalikan **produk live saja** dengan `pricing`, `grant`, `bonus_policy`, `checkout_policy`, `catalog_version`   |
| Checkout metadata      | `src/controllers/topupController.js`         | Menyimpan snapshot katalog T03 ke metadata order saat `create-order`                                                 |
| Settlement map         | `src/services/topupSettlementService.js`     | Menyimpan detail map status provider ke metadata payment dan serializer transaksi                                    |

## Matriks produk Phase 1

| `id`             | Nama (checkout)    | Harga IDR | `category`   | `engineSku`                   | Live checkout | Catatan grant                                                                     |
| ---------------- | ------------------ | --------- | ------------ | ----------------------------- | ------------- | --------------------------------------------------------------------------------- |
| `diamond_100`    | 100 Diamond Pack   | 15 000    | currency     | `engine_pack_scout`           | Ya            | Live total 100; first-purchase bonus 100 dipublikasikan tetapi belum aktif        |
| `diamond_550`    | 550 Diamond Pack   | 75 000    | currency     | `engine_pack_field`           | Ya            | Live total 600 = 550 base + 50 live bonus; first-purchase bonus 550 belum aktif   |
| `portal_pass`    | Portal Pass        | 99 000    | subscription | `engine_sub_portal_monthly`   | Tidak         | Tetap roadmap; entitlement subscription, belum dibuka untuk checkout live         |
| `rift_vip`       | Rift VIP           | 149 000   | subscription | `engine_sub_rift_vip`         | Tidak         | Tetap roadmap; entitlement subscription, belum dibuka untuk checkout live         |
| `clean_run`      | Clean Run (No Ads) | 29 000    | utility      | `engine_unlock_no_ads`        | Tidak         | Tetap roadmap; entitlement utility, belum dibuka untuk checkout live              |
| `bundle_starter` | Starter Burst      | 89 000    | bundle       | `engine_bundle_starter_burst` | Tidak         | Tetap roadmap; `baseAmount` grant 200 diamond, tetapi belum dibuka untuk checkout |

## Pricing dan Currency Rule

- Currency aktif checkout Phase 1: `IDR`
- Pricing model aktif: `fixed_phase_1`
- `GET /api/v1/products` mengembalikan `pricing.currency = IDR`, `settlement_currency = IDR`, dan `zero_decimal = true`
- Currency selain `IDR` belum aktif walau surface launch-scope bisa diperluas nanti

## Bonus Publication Rule

- `baseBonus` tetap aktif sebagai bagian dari `live_total_amount`
- `firstTimeBonus` sekarang dipublikasikan eksplisit lewat `bonus_policy`
- `firstTimeBonus` masih `first_purchase_enabled = false`
- Ringkasnya:
  - `diamond_100`: tidak ada live bonus; first-purchase bonus 100 belum aktif
  - `diamond_550`: live bonus 50 aktif; first-purchase bonus 550 belum aktif
  - SKU non-currency: label bonus di surface hanya label produk, fulfillment tetap entitlement SKU

## Aturan selarasan

1. Setiap `id` di `products.js` **harus** punya kunci sama di `SKU_MAP`.
2. `products[].category` **harus** sama dengan `SKU_MAP[].type`.
3. Kolom **`amount`** di `products.js` untuk paket non-currency adalah **placeholder tampilan / unit count**, bukan jumlah diamond; jumlah grant mengikuti `catalogPolicy.grant`.
4. Live checkout hanya boleh menerima SKU dengan `checkout_policy.order_enabled = true`.
5. Snapshot order wajib menyimpan `catalog_version`, `pricing`, `grant`, `bonus_policy`, `checkout_policy`, dan `currency_rule`.

## Provider Status Map

| Provider status | Normalized  | Payment state | Order path                    | Grant |
| --------------- | ----------- | ------------- | ----------------------------- | ----- |
| `SUCCESS`       | `success`   | `paid`        | `paid -> granting -> success` | Ya    |
| `SUCCEEDED`     | `success`   | `paid`        | `paid -> granting -> success` | Ya    |
| `PAID`          | `success`   | `paid`        | `paid -> granting -> success` | Ya    |
| `FAILED`        | `failed`    | `failed`      | `failed`                      | Tidak |
| `EXPIRED`       | `expired`   | `expired`     | `expired`                     | Tidak |
| `CANCELLED`     | `cancelled` | `cancelled`   | `cancelled`                   | Tidak |
| `CANCELED`      | `cancelled` | `cancelled`   | `cancelled`                   | Tidak |

Detail map ini sekarang ikut diserialisasi ke `payment_status_detail` pada response transaksi user/admin.

## Checkout Metadata Closure

Saat `create-order`, metadata order sekarang menyimpan:

- `catalog_version`
- `category`
- `pricing`
- `grant`
- `bonus_policy`
- `checkout`
  - `provider`
  - `payment_method`
  - `amount`
  - `currency`
  - `request_id`
  - `return_url`
  - `payment_url`
  - `provider_reference`
  - `product`
  - `checkout_policy`
  - `currency_rule`

## OpenAPI

Schema `ProductResponse`, `CreateOrderResponse`, dan `TransactionResponse` sekarang sudah memuat field T03 yang baru.

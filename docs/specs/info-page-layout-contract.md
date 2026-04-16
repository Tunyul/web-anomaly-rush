# Info Page Layout Contract

Dokumen ini mengunci baseline komposisi untuk halaman `help`, `support`, `terms`, `privacy`, dan `refund` supaya perubahan berikutnya tidak merusak struktur utama, urutan blok, atau slot runtime yang sekarang sudah stabil.

## Contract Aktif

- Contract version: `2026-04-info-v1`
- Halaman yang ikut kontrak:
  - `public/help.html`
  - `public/support.html`
  - `public/terms.html`
  - `public/privacy.html`
  - `public/refund.html`
- Sumber guard:
  - `test/support/info-page-contract.js`
  - `test/api.test.js`
  - `e2e/smoke.spec.js`

## Komposisi Yang Dikunci

Urutan besar halaman harus tetap seperti ini:

1. Hero ringkas dengan `3` pills dan `2` status items.
2. Warning banner tunggal.
3. Layout dua kolom `info-layout`.
4. Area konten utama:
   - `quick nav`
   - `action grid`
   - `3` kartu inti
   - mount `decision matrix`
   - mount `FAQ`
5. Sidebar:
   - `3` side cards
   - link ke halaman info lain yang relevan

Slot runtime berikut dianggap bagian dari kontrak dan tidak boleh dihapus tanpa migrasi yang disengaja:

- `data-info-quick-nav`
- `data-info-action-grid`
- `data-info-decision-matrix`
- `data-info-faq`
- `data-launch-*` placeholder di hero atau sidebar

## Yang Aman Diubah

- Copy di dalam hero, banner, cards, FAQ, dan sidebar.
- Label action link atau quick nav, selama target section yang sama tetap ada.
- Isi locale `id/en`, selama tidak menghilangkan section wajib.
- Gaya visual internal card, spacing, atau tone, selama landmark dan urutan utama tetap sama.

## Yang Dianggap Breaking

- Menghapus atau mengganti nama anchor section utama.
- Mengubah urutan blok `quick nav -> action grid -> core cards -> matrix -> FAQ -> sidebar`.
- Mengurangi jumlah kartu inti atau side card tanpa memperbarui kontrak.
- Menghapus mount point `data-info-*` yang dipakai runtime.
- Memindahkan halaman ke konsep layout baru tanpa bump contract version.

## Aturan Jika Nanti Harus Ubah Fondasi

Kalau ada perubahan yang memang harus mengubah komposisi utama:

1. Bump `data-info-layout-version` di semua halaman info yang terdampak.
2. Update `test/support/info-page-contract.js`.
3. Update smoke dan API test yang membaca kontrak.
4. Perbarui dokumen ini supaya baseline barunya jelas.

Dengan pola ini, revisi copy atau penambahan isi tetap fleksibel, tapi perubahan fondasi harus eksplisit dan tidak bisa lolos diam-diam.

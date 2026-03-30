const products = require('./products');
const { SKU_MAP } = require('./skuMapper');

/**
 * Validasi bahwa sumber katalog checkout (products) dan mapping grant engine (SKU_MAP)
 * memakai id yang sama dan category/type selaras. Dipanggil dari test; bisa dipakai
 * di bootstrap dev bila diperlukan.
 */
function validateCatalogAlignment() {
  const errors = [];
  const productById = new Map(products.map((p) => [p.id, p]));
  const productIds = new Set(productById.keys());
  const skuIds = new Set(Object.keys(SKU_MAP));

  for (const id of productIds) {
    if (!skuIds.has(id)) {
      errors.push(`Product id "${id}" has no entry in skuMapper.SKU_MAP`);
    }
  }

  for (const id of skuIds) {
    if (!productIds.has(id)) {
      errors.push(`SKU_MAP key "${id}" has no product in products.js`);
    }
  }

  for (const p of products) {
    const mapping = SKU_MAP[p.id];
    if (!mapping) {
      continue;
    }

    if (mapping.type !== p.category) {
      errors.push(
        `Product "${p.id}": category "${p.category}" does not match SKU_MAP type "${mapping.type}"`,
      );
    }
  }

  return errors;
}

module.exports = {
  validateCatalogAlignment,
};

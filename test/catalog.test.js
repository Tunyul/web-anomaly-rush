const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateCatalogAlignment } = require('../src/utils/catalogIntegrity');

test('products.js and skuMapper.SKU_MAP stay aligned', () => {
  const errors = validateCatalogAlignment();
  assert.deepEqual(errors, [], errors.join('; '));
});

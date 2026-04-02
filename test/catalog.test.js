const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateCatalogAlignment } = require('../src/utils/catalogIntegrity');
const {
  CATALOG_VERSION,
  getPublishedCatalog,
  getPublishedProductById,
  getProviderStatusDetails,
} = require('../src/utils/catalogPolicy');

test('products.js and skuMapper.SKU_MAP stay aligned', () => {
  const errors = validateCatalogAlignment();
  assert.deepEqual(errors, [], errors.join('; '));
});

test('published catalog exposes only live checkout products with T03 policy fields', () => {
  const catalog = getPublishedCatalog();

  assert.deepEqual(
    catalog.map((product) => product.id),
    ['diamond_100', 'diamond_550'],
  );

  const fieldPack = catalog.find((product) => product.id === 'diamond_550');
  assert.equal(fieldPack.catalog_version, CATALOG_VERSION);
  assert.equal(fieldPack.live, true);
  assert.equal(fieldPack.roadmap, false);
  assert.equal(fieldPack.pricing.currency, 'IDR');
  assert.equal(fieldPack.grant.base_amount, 550);
  assert.equal(fieldPack.grant.live_bonus, 50);
  assert.equal(fieldPack.grant.live_total_amount, 600);
  assert.equal(fieldPack.grant.first_purchase_total_amount, 1100);
  assert.equal(fieldPack.bonus_policy.publication_state, 'published_not_active');
  assert.equal(fieldPack.checkout_policy.order_enabled, true);

  const portalPass = getPublishedProductById('portal_pass');
  assert.equal(portalPass.live, false);
  assert.equal(portalPass.roadmap, true);
  assert.equal(portalPass.checkout_policy.order_enabled, false);
});

test('provider status map resolves grant path and terminal states', () => {
  const success = getProviderStatusDetails('success');
  const cancelled = getProviderStatusDetails('cancelled');
  const unknown = getProviderStatusDetails('processing');

  assert.equal(success.provider_status, 'SUCCESS');
  assert.equal(success.normalized_status, 'success');
  assert.deepEqual(success.settlement_path, ['paid', 'granting', 'success']);
  assert.equal(success.grants_allowed, true);

  assert.equal(cancelled.normalized_status, 'cancelled');
  assert.equal(cancelled.is_terminal_provider_state, true);
  assert.deepEqual(cancelled.settlement_path, ['cancelled']);

  assert.equal(unknown.provider_status, 'PROCESSING');
  assert.equal(unknown.normalized_status, null);
  assert.deepEqual(unknown.settlement_path, []);
});

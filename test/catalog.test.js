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
    [
      'gems_small',
      'gems_standard',
      'gems_big',
      'gems_mega',
      'starter_bundle',
      'progress_bundle',
      'cosmetic_bundle',
    ],
  );

  const progressBundle = catalog.find((product) => product.id === 'progress_bundle');
  assert.equal(progressBundle.catalog_version, CATALOG_VERSION);
  assert.equal(progressBundle.live, true);
  assert.equal(progressBundle.roadmap, false);
  assert.equal(progressBundle.pricing.currency, 'IDR');
  assert.equal(progressBundle.grant.base_amount, 2750);
  assert.equal(progressBundle.grant.live_bonus, 0);
  assert.equal(progressBundle.grant.live_total_amount, 2750);
  assert.equal(progressBundle.grant.first_purchase_total_amount, 2750);
  assert.equal(progressBundle.grant.coins, 2500);
  assert.equal(progressBundle.grant.gems, 250);
  assert.equal(progressBundle.grant.powerups.magnet_30s_tokens, 3);
  assert.equal(progressBundle.bonus_policy.publication_state, 'live');
  assert.equal(progressBundle.checkout_policy.order_enabled, true);

  const cosmeticBundle = getPublishedProductById('cosmetic_bundle');
  assert.equal(cosmeticBundle.live, true);
  assert.equal(cosmeticBundle.roadmap, false);
  assert.equal(cosmeticBundle.checkout_policy.order_enabled, true);

  const unknownProduct = getPublishedProductById('portal_pass');
  assert.equal(unknownProduct, null);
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

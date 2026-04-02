/**
 * T03: SKU Catalog & Engine Mapping
 * Mapping productId di portal web ke SKU yang dikenali engine game Anomaly Rush.
 */

const SKU_MAP = {
  diamond_100: {
    engineSku: 'engine_pack_scout',
    baseAmount: 100,
    baseBonus: 0,
    firstTimeBonus: 100,
    type: 'currency',
  },
  diamond_550: {
    engineSku: 'engine_pack_field',
    baseAmount: 550,
    baseBonus: 50,
    firstTimeBonus: 550,
    type: 'currency',
  },
  portal_pass: {
    engineSku: 'engine_sub_portal_monthly',
    baseAmount: 0,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'subscription',
  },
  rift_vip: {
    engineSku: 'engine_sub_rift_vip',
    baseAmount: 0,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'subscription',
  },
  clean_run: {
    engineSku: 'engine_unlock_no_ads',
    baseAmount: 0,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'utility',
  },
  bundle_starter: {
    engineSku: 'engine_bundle_starter_burst',
    baseAmount: 200,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'bundle',
  },
};

/**
 * Mendapatkan detail mapping untuk proses claim/grant engine.
 */
const getEngineSkuMapping = (productId, isFirstTime = false) => {
  const mapping = SKU_MAP[productId];
  if (!mapping) {
    return {
      engineSku: 'unknown_sku',
      totalAmount: 0,
      type: 'unknown',
    };
  }

  // Hitung total bonus
  const activeBonus = isFirstTime ? mapping.firstTimeBonus : mapping.baseBonus;
  const totalAmount = mapping.baseAmount + activeBonus;

  return {
    engineSku: mapping.engineSku,
    baseAmount: mapping.baseAmount,
    baseBonus: mapping.baseBonus,
    firstTimeBonus: mapping.firstTimeBonus,
    bonusAmount: activeBonus,
    totalAmount,
    type: mapping.type,
  };
};

module.exports = {
  SKU_MAP,
  getEngineSkuMapping,
};

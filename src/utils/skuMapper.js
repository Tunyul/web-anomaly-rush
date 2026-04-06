/**
 * T03: SKU Catalog & Engine Mapping
 * Mapping productId di portal web ke SKU yang dikenali engine game Anomaly Rush.
 */

const SKU_MAP = {
  gems_small: {
    engineSku: 'gems_small',
    baseAmount: 100,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'gems',
  },
  gems_standard: {
    engineSku: 'gems_standard',
    baseAmount: 330,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'gems',
  },
  gems_big: {
    engineSku: 'gems_big',
    baseAmount: 950,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'gems',
  },
  gems_mega: {
    engineSku: 'gems_mega',
    baseAmount: 2500,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'gems',
  },
  starter_bundle: {
    engineSku: 'starter_bundle',
    baseAmount: 1100,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'bundle',
  },
  progress_bundle: {
    engineSku: 'progress_bundle',
    baseAmount: 2750,
    baseBonus: 0,
    firstTimeBonus: 0,
    type: 'bundle',
  },
  cosmetic_bundle: {
    engineSku: 'cosmetic_bundle',
    baseAmount: 1700,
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

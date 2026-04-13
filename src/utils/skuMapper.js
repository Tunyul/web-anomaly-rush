const getEngineSkuMapping = (productId, _isFirstPurchase) => {
  const mappings = {
    gems_small: { type: 'gems', engineSku: 'gems_small', baseAmount: 100, totalAmount: 100 },
    gems_standard: { type: 'gems', engineSku: 'gems_standard', baseAmount: 300, totalAmount: 330 },
    gems_big: { type: 'gems', engineSku: 'gems_big', baseAmount: 850, totalAmount: 950 },
    gems_mega: { type: 'gems', engineSku: 'gems_mega', baseAmount: 2000, totalAmount: 2500 },
    starter_bundle: {
      type: 'bundle',
      engineSku: 'starter_bundle',
      baseAmount: 1100,
      totalAmount: 1100,
    },
    progress_bundle: {
      type: 'bundle',
      engineSku: 'progress_bundle',
      baseAmount: 2750,
      totalAmount: 2750,
    },
    cosmetic_bundle: {
      type: 'bundle',
      engineSku: 'cosmetic_bundle',
      baseAmount: 1700,
      totalAmount: 1700,
    },
  };

  return (
    mappings[productId] || { type: 'unknown', engineSku: productId, baseAmount: 0, totalAmount: 0 }
  );
};

module.exports = {
  getEngineSkuMapping,
};

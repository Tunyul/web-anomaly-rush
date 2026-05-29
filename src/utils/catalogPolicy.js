const packageJson = require('../../package.json');

const CATALOG_VERSION = `${packageJson.version}-t03`;
const DEFAULT_PAYMENT_METHODS = ['card', 'apple_pay', 'google_pay', 'bank_transfer'];
const DEFAULT_LIVE_PRODUCT_IDS = [
  'gems_small',
  'gems_standard',
  'gems_ultra',
  'gems_big',
  'gems_mega',
  'starter_bundle',
  'progress_bundle',
  'cosmetic_bundle',
  'powerup_pack',
  'premium_bundle',
];

const DEFAULT_PRODUCT_BADGES = {
  gems_small: null,
  gems_standard: 'HEMAT',
  gems_ultra: 'POPULER',
  gems_big: 'POPULER',
  gems_mega: null,
  starter_bundle: 'NEW',
  progress_bundle: null,
  cosmetic_bundle: null,
  powerup_pack: 'NEW',
  premium_bundle: 'HEMAT',
};
const PAYMENT_PROVIDER = 'airwallex';

// Product catalog from ShopCatalog.gd / TOPUP_PRODUCT_LIST.md
const products = [
  {
    id: 'gems_small',
    name: 'Gems Small Pack',
    category: 'gems',
    price: 15000,
    currency: 'IDR',
    icon_class: 'fa-gem',
    grant: { gems: 100 },
    badge: DEFAULT_PRODUCT_BADGES.gems_small,
  },
  {
    id: 'gems_standard',
    name: 'Gems Standard Pack',
    category: 'gems',
    price: 45000,
    currency: 'IDR',
    icon_class: 'fa-gem',
    grant: { gems: 330 },
    badge: DEFAULT_PRODUCT_BADGES.gems_standard,
  },
  {
    id: 'gems_big',
    name: 'Gems Big Pack',
    category: 'gems',
    price: 99000,
    currency: 'IDR',
    icon_class: 'fa-gem',
    grant: { gems: 950 },
    badge: DEFAULT_PRODUCT_BADGES.gems_big,
  },
  {
    id: 'gems_mega',
    name: 'Gems Mega Pack',
    category: 'gems',
    price: 199000,
    currency: 'IDR',
    icon_class: 'fa-gem',
    grant: { gems: 2500 },
    badge: DEFAULT_PRODUCT_BADGES.gems_mega,
  },
  {
    id: 'starter_bundle',
    name: 'Starter Bundle',
    category: 'bundle',
    price: 29000,
    currency: 'IDR',
    icon_class: 'fa-box',
    grant: { coins: 1000, gems: 100 },
    badge: DEFAULT_PRODUCT_BADGES.starter_bundle,
  },
  {
    id: 'progress_bundle',
    name: 'Progress Bundle',
    category: 'bundle',
    price: 59000,
    currency: 'IDR',
    icon_class: 'fa-box',
    grant: { coins: 2500, gems: 250 },
    badge: DEFAULT_PRODUCT_BADGES.progress_bundle,
  },
  {
    id: 'cosmetic_bundle',
    name: 'Cosmetic Bundle',
    category: 'bundle',
    price: 49000,
    currency: 'IDR',
    icon_class: 'fa-box',
    grant: { coins: 1500, gems: 200 },
    badge: DEFAULT_PRODUCT_BADGES.cosmetic_bundle,
  },
  {
    id: 'gems_ultra',
    name: 'Gems Ultra Pack',
    category: 'gems',
    price: 149000,
    currency: 'IDR',
    icon_class: 'fa-gem',
    grant: { gems: 1500 },
    badge: DEFAULT_PRODUCT_BADGES.gems_ultra,
  },
  {
    id: 'premium_bundle',
    name: 'Premium Bundle',
    category: 'bundle',
    price: 89000,
    currency: 'IDR',
    icon_class: 'fa-crown',
    grant: { coins: 3500, gems: 400 },
    badge: DEFAULT_PRODUCT_BADGES.premium_bundle,
  },
  {
    id: 'powerup_pack',
    name: 'Powerup Pack',
    category: 'bundle',
    price: 39000,
    currency: 'IDR',
    icon_class: 'fa-bolt',
    grant: { coins: 500, gems: 150 },
    badge: DEFAULT_PRODUCT_BADGES.powerup_pack,
  },
];

const CURRENCY_RULES = Object.freeze({
  IDR: Object.freeze({
    code: 'IDR',
    locale: 'id-ID',
    zeroDecimal: true,
    symbol: 'Rp',
    settlementCurrency: 'IDR',
    pricingModel: 'fixed_phase_1',
  }),
});

const PROVIDER_STATUS_MAP = Object.freeze({
  SUCCESS: Object.freeze({
    normalized_status: 'success',
    payment_state: 'paid',
    order_state: 'success',
    grants_allowed: true,
    is_terminal_provider_state: false,
    settlement_path: ['paid', 'granting', 'success'],
  }),
  SUCCEEDED: Object.freeze({
    normalized_status: 'success',
    payment_state: 'paid',
    order_state: 'success',
    grants_allowed: true,
    is_terminal_provider_state: false,
    settlement_path: ['paid', 'granting', 'success'],
  }),
  PAID: Object.freeze({
    normalized_status: 'success',
    payment_state: 'paid',
    order_state: 'success',
    grants_allowed: true,
    is_terminal_provider_state: false,
    settlement_path: ['paid', 'granting', 'success'],
  }),
  FAILED: Object.freeze({
    normalized_status: 'failed',
    payment_state: 'failed',
    order_state: 'failed',
    grants_allowed: false,
    is_terminal_provider_state: true,
    settlement_path: ['failed'],
  }),
  EXPIRED: Object.freeze({
    normalized_status: 'expired',
    payment_state: 'expired',
    order_state: 'expired',
    grants_allowed: false,
    is_terminal_provider_state: true,
    settlement_path: ['expired'],
  }),
  CANCELLED: Object.freeze({
    normalized_status: 'cancelled',
    payment_state: 'cancelled',
    order_state: 'cancelled',
    grants_allowed: false,
    is_terminal_provider_state: true,
    settlement_path: ['cancelled'],
  }),
  CANCELED: Object.freeze({
    normalized_status: 'cancelled',
    payment_state: 'cancelled',
    order_state: 'cancelled',
    grants_allowed: false,
    is_terminal_provider_state: true,
    settlement_path: ['cancelled'],
  }),
});

const normalizeStatus = (value) =>
  String(value || '')
    .trim()
    .toUpperCase();

const parseList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const getSupportedPaymentMethods = () => DEFAULT_PAYMENT_METHODS.slice();

const getLiveProductIds = () => {
  const configured = parseList(process.env.LAUNCH_ACTIVE_PRODUCT_IDS || '');
  return configured.length ? configured : DEFAULT_LIVE_PRODUCT_IDS.slice();
};

const isSupportedPaymentMethod = (value) =>
  getSupportedPaymentMethods().includes(String(value || '').trim());

const getCurrencyRule = (currency = 'IDR') => {
  const normalizedCurrency = normalizeStatus(currency) || 'IDR';

  return (
    CURRENCY_RULES[normalizedCurrency] || {
      code: normalizedCurrency,
      locale: normalizedCurrency === 'IDR' ? 'id-ID' : 'en-US',
      zeroDecimal: normalizedCurrency === 'IDR',
      symbol: normalizedCurrency === 'IDR' ? 'Rp' : normalizedCurrency,
      settlementCurrency: normalizedCurrency,
      pricingModel: 'fixed_phase_1',
    }
  );
};

const getGrantUnitLabel = (type) => {
  const labels = {
    gems: 'gems',
    bundle: 'bundle',
    unknown: 'unit',
  };

  return labels[type] || labels.unknown;
};

const getPowerups = (grant = {}) =>
  grant?.powerups && typeof grant.powerups === 'object' ? grant.powerups : {};

const getPrimaryGrantAmount = (grant = {}) => {
  const gems = Number(grant.gems || 0);
  const coins = Number(grant.coins || 0);
  return gems > 0 ? gems : coins;
};

const buildGrantSummary = (grant = {}) => {
  const parts = [];
  const coins = Number(grant.coins || 0);
  const gems = Number(grant.gems || 0);

  if (coins > 0) {
    parts.push(`${coins} coins`);
  }

  if (gems > 0) {
    parts.push(`${gems} gems`);
  }

  Object.entries(getPowerups(grant)).forEach(([key, value]) => {
    if (Number(value || 0) > 0) {
      parts.push(`${value} ${key}`);
    }
  });

  return parts.join(', ');
};

const buildPublishedProduct = (product) => {
  const launchScope = {
    currencies: ['IDR'],
    paymentMethods: DEFAULT_PAYMENT_METHODS,
    guestCheckoutEnabled: false,
    uidVerificationRequired: true,
  };
  const currencyRule = getCurrencyRule(product.currency);
  const liveProductIds = getLiveProductIds();
  const primaryGrantAmount = getPrimaryGrantAmount(product.grant);
  const isLive = liveProductIds.includes(product.id);
  const productBadge = product.badge || DEFAULT_PRODUCT_BADGES[product.id] || null;

  return {
    ...product,
    catalog_version: CATALOG_VERSION,
    live: isLive,
    roadmap: !isLive,
    promo: Boolean(productBadge),
    pricing: {
      amount: Number(product.price || 0),
      display_amount: Number(product.price || 0),
      currency: currencyRule.code,
      settlement_currency: currencyRule.settlementCurrency,
      pricing_model: currencyRule.pricingModel,
      zero_decimal: currencyRule.zeroDecimal,
      locale: currencyRule.locale,
      active_currencies: launchScope.currencies,
    },
    grant: {
      type: product.category === 'gems' ? 'gems' : 'bundle',
      engine_sku: product.id,
      requested_amount: primaryGrantAmount,
      first_purchase_enabled: false,
      unit_label: getGrantUnitLabel(product.category),
      coins: Number(product.grant?.coins || 0),
      gems: Number(product.grant?.gems || 0),
      powerups: getPowerups(product.grant),
      summary: buildGrantSummary(product.grant),
    },
    bonus_policy: {
      label: product.badge || product.bonus || null,
      live_bonus: 0,
      first_purchase_bonus: 0,
      applies_once_per_account: false,
      first_purchase_enabled: false,
      publication_state: 'live',
      summary:
        product.description ||
        'Grant diproses backend setelah pembayaran tervalidasi dan tetap melekat ke UID terverifikasi.',
    },
    checkout_policy: {
      payment_provider: PAYMENT_PROVIDER,
      supported_payment_methods: launchScope.paymentMethods,
      supported_currencies: launchScope.currencies,
      requires_verified_game_uid: launchScope.uidVerificationRequired,
      guest_checkout_enabled: launchScope.guestCheckoutEnabled,
      order_enabled: isLive,
    },
  };
};

const getPublishedCatalog = ({ includeRoadmap = false } = {}) =>
  products
    .map((product) => buildPublishedProduct(product))
    .filter((product) => includeRoadmap || product.live);

const getPublishedProductById = (productId) => {
  const product = products.find((entry) => entry.id === productId);
  return product ? buildPublishedProduct(product) : null;
};

const getProviderStatusDetails = (providerStatus) => {
  const normalized = normalizeStatus(providerStatus);
  const matched = PROVIDER_STATUS_MAP[normalized];

  if (!matched) {
    return {
      provider_status: normalized,
      normalized_status: null,
      payment_state: null,
      order_state: null,
      grants_allowed: false,
      is_terminal_provider_state: false,
      settlement_path: [],
    };
  }

  return {
    provider_status: normalized,
    ...matched,
  };
};

const buildCheckoutMetadata = ({
  orderId,
  userId,
  paymentMethod,
  publishedProduct,
  paymentSession,
  gameUid,
}) => ({
  version: CATALOG_VERSION,
  order_id: orderId,
  user_id: String(userId),
  provider: PAYMENT_PROVIDER,
  payment_method: paymentMethod,
  amount: publishedProduct.pricing.amount,
  currency: publishedProduct.pricing.currency,
  game_uid: gameUid || null,
  request_id: paymentSession.metadata?.requestId || null,
  return_url: paymentSession.metadata?.returnUrl || null,
  payment_url: paymentSession.paymentUrl || null,
  provider_reference: paymentSession.providerReference || null,
  provider_mock: Boolean(paymentSession.metadata?.mock),
  product: {
    id: publishedProduct.id,
    name: publishedProduct.name,
    category: publishedProduct.category,
    icon_class: publishedProduct.icon_class,
    icon_asset: publishedProduct.icon_asset || null,
    label: publishedProduct.bonus || null,
  },
  pricing: publishedProduct.pricing,
  grant: publishedProduct.grant,
  bonus_policy: publishedProduct.bonus_policy,
  checkout_policy: publishedProduct.checkout_policy,
  currency_rule: getCurrencyRule(publishedProduct.currency),
});

module.exports = {
  CATALOG_VERSION,
  PAYMENT_PROVIDER,
  getCurrencyRule,
  getPublishedCatalog,
  getPublishedProductById,
  buildPublishedProduct,
  getProviderStatusDetails,
  getSupportedPaymentMethods,
  isSupportedPaymentMethod,
  buildCheckoutMetadata,
};

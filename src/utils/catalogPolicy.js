const packageJson = require('../../package.json');
const { getLaunchScope } = require('../config/launchScope');
const products = require('./products');
const { getEngineSkuMapping } = require('./skuMapper');

const CATALOG_VERSION = `${packageJson.version}-t03`;
const DEFAULT_PAYMENT_METHODS = ['card', 'apple_pay', 'google_pay', 'bank_transfer'];
const DEFAULT_LIVE_PRODUCT_IDS = [
  'gems_small',
  'gems_standard',
  'gems_big',
  'gems_mega',
  'starter_bundle',
  'progress_bundle',
  'cosmetic_bundle',
];
const PAYMENT_PROVIDER = 'airwallex';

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

const getLaunchScopeSnapshot = () => {
  const scope = getLaunchScope();

  return {
    currencies: scope.currencies?.length ? scope.currencies : ['IDR'],
    paymentMethods: scope.paymentMethods?.length
      ? scope.paymentMethods
      : DEFAULT_PAYMENT_METHODS.slice(),
    guestCheckoutEnabled: Boolean(scope.guestCheckoutEnabled),
    uidVerificationRequired: Boolean(scope.uidVerificationRequired),
  };
};

const getSupportedPaymentMethods = () => getLaunchScopeSnapshot().paymentMethods.slice();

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
  const mapping = getEngineSkuMapping(product.id, false);
  const launchScope = getLaunchScopeSnapshot();
  const currencyRule = getCurrencyRule(product.currency);
  const liveProductIds = getLiveProductIds();
  const primaryGrantAmount = getPrimaryGrantAmount(product.grant);
  const isLive = liveProductIds.includes(product.id);

  return {
    ...product,
    catalog_version: CATALOG_VERSION,
    live: isLive,
    roadmap: !isLive,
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
      type: mapping.type,
      engine_sku: mapping.engineSku,
      requested_amount: primaryGrantAmount,
      base_amount: Number(mapping.baseAmount || primaryGrantAmount || 0),
      live_bonus: Number(mapping.baseBonus || 0),
      live_total_amount: Number(mapping.totalAmount || primaryGrantAmount || 0),
      first_purchase_bonus: Number(mapping.firstTimeBonus || 0),
      first_purchase_total_amount: Number(mapping.totalAmount || primaryGrantAmount || 0),
      first_purchase_enabled: false,
      unit_label: getGrantUnitLabel(mapping.type),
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
  getProviderStatusDetails,
  getSupportedPaymentMethods,
  isSupportedPaymentMethod,
  buildCheckoutMetadata,
};

const parseBoolean = (value, fallback = false) => {
  if (value == null || value === '') {
    return fallback;
  }

  return !['false', '0', 'no', 'off'].includes(String(value).trim().toLowerCase());
};

const parseList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const buildLaunchScope = () => {
  const primaryMarket = process.env.LAUNCH_PRIMARY_MARKET || '';
  const activeMarkets = parseList(process.env.LAUNCH_ACTIVE_MARKETS || primaryMarket);

  return {
    status: process.env.LAUNCH_SCOPE_STATUS || 'phase_1_draft_ready_for_owner_review',
    ownerDecisionPending: parseBoolean(process.env.LAUNCH_OWNER_DECISION_PENDING, true),
    primaryMarket,
    activeMarkets,
    currencies: parseList(process.env.LAUNCH_ACTIVE_CURRENCIES || 'IDR'),
    paymentMethods: parseList(
      process.env.LAUNCH_PAYMENT_METHODS || 'card,apple_pay,google_pay,bank_transfer',
    ),
    games: parseList(process.env.LAUNCH_ACTIVE_GAMES || 'anomaly-rush'),
    guestCheckoutEnabled: parseBoolean(process.env.LAUNCH_GUEST_CHECKOUT_ENABLED, false),
    uidVerificationRequired: parseBoolean(process.env.LAUNCH_UID_VERIFICATION_REQUIRED, true),
    legalStatus: process.env.LAUNCH_LEGAL_STATUS || 'phase_1_draft_ready_for_owner_review',
    supportEmail: process.env.SUPPORT_EMAIL || '',
    supportChannel: process.env.SUPPORT_CHANNEL || 'Contact pending publication',
    supportHours: process.env.SUPPORT_HOURS || 'Hours published after owner approval',
  };
};

const getLaunchScope = () => buildLaunchScope();

module.exports = {
  getLaunchScope,
};

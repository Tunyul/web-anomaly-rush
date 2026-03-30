const crypto = require('node:crypto');
const { normalizeGameUid, getPlayerSummary } = require('./gameUidService');

const buildGrantId = ({ orderId, gameUid, grantType, grantAmount }) =>
  `grant_${crypto
    .createHash('sha256')
    .update(`${orderId}:${normalizeGameUid(gameUid)}:${grantType}:${grantAmount}`)
    .digest('hex')
    .slice(0, 16)}`;

const shouldRequireManualReview = ({ gameUid }) => {
  const normalizedGameUid = normalizeGameUid(gameUid);
  return normalizedGameUid.includes('REVIEW') || normalizedGameUid.includes('MANUAL');
};

const submitGrant = async ({
  orderId,
  gameUid,
  grantType,
  grantAmount,
  productId,
  engineSku,
  currency,
  paymentProvider,
  providerReference,
}) => {
  const normalizedGameUid = normalizeGameUid(gameUid);
  const numericGrantAmount = Number(grantAmount || 0);

  if (!normalizedGameUid) {
    const error = new Error('Game UID is required before submitting a grant');
    error.statusCode = 400;
    throw error;
  }

  if (!Number.isFinite(numericGrantAmount) || numericGrantAmount <= 0) {
    const error = new Error('Grant amount must be greater than zero');
    error.statusCode = 400;
    throw error;
  }

  const grantId = buildGrantId({
    orderId,
    gameUid: normalizedGameUid,
    grantType,
    grantAmount: numericGrantAmount,
  });
  const playerSummary = getPlayerSummary({ gameUid: normalizedGameUid });

  if (shouldRequireManualReview({ gameUid: normalizedGameUid })) {
    return {
      grant_id: grantId,
      state: 'needs_manual_review',
      reason: 'stub_manual_review_rule',
      player_summary: playerSummary,
    };
  }

  const grantedAt = new Date().toISOString();

  return {
    grant_id: grantId,
    state: 'success',
    granted_at: grantedAt,
    player_summary: playerSummary,
    receipt: {
      order_id: orderId,
      game_uid: normalizedGameUid,
      product_id: productId || null,
      engine_sku: engineSku || 'unknown_sku',
      grant_type: grantType,
      grant_amount: numericGrantAmount,
      currency: currency || 'IDR',
      payment_provider: paymentProvider || 'airwallex',
      provider_reference: providerReference || null,
    },
  };
};

module.exports = {
  submitGrant,
};

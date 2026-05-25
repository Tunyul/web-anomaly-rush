const { TopupTransaction, GrantLedger, Wallet, AuditLog, sequelize, User } = require('../models');
const { getEngineSkuMapping } = require('../utils/skuMapper');
const { submitGrant } = require('./gameBackendService');
const {
  getProviderStatusDetails,
  getPublishedProductById,
  buildPublishedProduct,
  PAYMENT_PROVIDER,
  buildCheckoutMetadata,
} = require('../utils/catalogPolicy');

const SUCCESS_STATUSES = new Set(['PAID', 'SUCCESS']);
const FAILED_STATUSES = new Set(['FAILED']);
const EXPIRED_STATUSES = new Set(['EXPIRED']);
const CANCELLED_STATUSES = new Set(['CANCELLED', 'CANCELED']);

const TERMINAL_AUDIT_ACTIONS = Object.freeze({
  failed: 'TOPUP_FAILED',
  expired: 'TOPUP_EXPIRED',
  cancelled: 'TOPUP_CANCELLED',
});

const safeParseJson = (value) => {
  if (!value) {
    return {};
  }

  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
};

const getTransactionMetadata = (transaction) => safeParseJson(transaction.metadata);

const setTransactionMetadata = (transaction, metadata) => {
  transaction.metadata = JSON.stringify(metadata);
  return metadata;
};

const normalizeProviderStatus = (status) => {
  const normalized = String(status || '')
    .trim()
    .toUpperCase();

  if (SUCCESS_STATUSES.has(normalized)) {
    return 'success';
  }

  if (FAILED_STATUSES.has(normalized)) {
    return 'failed';
  }

  if (EXPIRED_STATUSES.has(normalized)) {
    return 'expired';
  }

  if (CANCELLED_STATUSES.has(normalized)) {
    return 'cancelled';
  }

  return null;
};

const buildPaymentMetadata = ({
  metadata,
  state,
  providerStatus,
  providerAmount,
  providerReference,
  providerEventName,
  timestampKey,
  timestampValue,
}) => ({
  ...metadata,
  payment: {
    ...(metadata.payment || {}),
    state,
    provider_status: String(providerStatus || '').toUpperCase(),
    provider_event_name: providerEventName || null,
    provider_status_detail: getProviderStatusDetails(providerStatus),
    provider_amount: Number(providerAmount || 0),
    provider_reference: providerReference || null,
    [timestampKey]: timestampValue,
  },
});

const buildGrantMetadata = ({ metadata, state, details = {} }) => ({
  ...metadata,
  grant: {
    ...(metadata.grant || {}),
    state,
    ...details,
  },
});

const getCheckoutGrantBreakdown = (metadata = {}) => {
  const checkoutGrant = metadata.checkout?.grant;
  const legacyGrant = metadata.grant;
  const source =
    checkoutGrant && typeof checkoutGrant === 'object'
      ? checkoutGrant
      : legacyGrant && typeof legacyGrant === 'object'
        ? legacyGrant
        : {};

  const powerups = source.powerups && typeof source.powerups === 'object' ? source.powerups : {};

  return {
    coins: Number(source.coins || 0),
    gems: Number(source.gems || 0),
    powerups,
    summary: source.summary || null,
    type: source.type || null,
    engineSku: source.engine_sku || null,
    requestedAmount: Number(
      source.requested_amount || source.live_total_amount || source.base_amount || 0,
    ),
  };
};

const getPrimaryGrantSnapshot = (grantBreakdown = {}, providerAmount, transactionAmount) => {
  const gems = Number(grantBreakdown.gems || 0);
  const coins = Number(grantBreakdown.coins || 0);

  if (gems > 0 && coins <= 0) {
    return {
      grantType: 'gems',
      grantAmount: gems,
    };
  }

  if (coins > 0 && gems <= 0) {
    return {
      grantType: 'coins',
      grantAmount: coins,
    };
  }

  if (gems > 0 || coins > 0) {
    return {
      grantType: 'bundle',
      grantAmount: gems > 0 ? gems : coins,
    };
  }

  return {
    grantType: 'balance',
    grantAmount: Number(providerAmount || transactionAmount || 0),
  };
};

const saveTransaction = async ({
  transaction,
  transactionContext,
  status,
  externalRef,
  metadata,
}) => {
  transaction.status = status;
  transaction.external_ref = externalRef;
  setTransactionMetadata(transaction, metadata);
  await transaction.save({ transaction: transactionContext });
};

const writeAuditLog = ({
  transaction,
  transactionContext,
  action,
  changes,
  ipAddress,
  userAgent,
}) =>
  AuditLog.create(
    {
      user_id: transaction.user_id,
      action,
      entity_type: 'TopupTransaction',
      entity_id: transaction.order_id,
      changes: JSON.stringify(changes),
      ip_address: ipAddress,
      user_agent: userAgent,
    },
    { transaction: transactionContext },
  );

const getGrantDetails = (transaction, providerAmount) => {
  const metadata = getTransactionMetadata(transaction);
  const grantBreakdown = getCheckoutGrantBreakdown(metadata);

  if (metadata.product_id) {
    const mapping = getEngineSkuMapping(metadata.product_id, false);
    const primaryGrant = getPrimaryGrantSnapshot(
      grantBreakdown,
      providerAmount,
      transaction.amount,
    );

    return {
      grantType: primaryGrant.grantType,
      grantAmount:
        primaryGrant.grantAmount > 0
          ? primaryGrant.grantAmount
          : Number(mapping.totalAmount || grantBreakdown.requestedAmount || 0),
      productId: metadata.product_id,
      engineSku: mapping.engineSku,
      grantBreakdown,
    };
  }

  return {
    grantType: 'balance',
    grantAmount: Number(providerAmount || transaction.amount || 0),
    productId: null,
    engineSku: null,
    grantBreakdown,
  };
};

const serializeTransaction = (transaction) => {
  const metadata = getTransactionMetadata(transaction);
  const ledgerEntry = transaction.ledger_entry || null;
  const grantMetadata = metadata.grant || {};
  const paymentMetadata = metadata.payment || {};
  const checkoutMetadata = metadata.checkout || {};
  const grantBreakdown = getCheckoutGrantBreakdown(metadata);
  const primaryGrant = getPrimaryGrantSnapshot(
    grantBreakdown,
    paymentMetadata.provider_amount,
    transaction.amount,
  );

  return {
    order_id: transaction.order_id,
    status: transaction.status,
    amount: Number(transaction.amount || 0),
    currency: transaction.currency,
    payment_method: transaction.payment_method,
    external_ref: transaction.external_ref,
    game_uid: transaction.game_uid || null,
    product_id: metadata.product_id || null,
    product_name: metadata.product_name || null,
    granted_amount: ledgerEntry ? Number(ledgerEntry.amount || 0) : 0,
    requested_grant_amount: primaryGrant.grantAmount,
    grant_type: grantMetadata.grant_type || grantBreakdown.type || primaryGrant.grantType,
    grant_status: grantMetadata.state || null,
    grant_reference: grantMetadata.grant_id || null,
    payment_state: paymentMetadata.state || null,
    payment_provider: checkoutMetadata.provider || metadata.provider || null,
    payment_provider_status: paymentMetadata.provider_status || null,
    payment_provider_event: paymentMetadata.provider_event_name || null,
    payment_status_detail: paymentMetadata.provider_status_detail || null,
    payment_url: checkoutMetadata.payment_url || metadata.payment_url || null,
    provider_mock: Boolean(checkoutMetadata.provider_mock || metadata.provider_mock),
    catalog_version: metadata.catalog_version || checkoutMetadata.version || null,
    product_category: metadata.category || checkoutMetadata.product?.category || null,
    bonus_policy: metadata.bonus_policy || checkoutMetadata.bonus_policy || null,
    grant_breakdown: {
      coins: grantBreakdown.coins,
      gems: grantBreakdown.gems,
      powerups: grantBreakdown.powerups,
      summary: grantBreakdown.summary,
    },
    created_at: transaction.createdAt,
    updated_at: transaction.updatedAt,
    settled_at: grantMetadata.acknowledged_at || (ledgerEntry ? ledgerEntry.createdAt : null),
    player_summary: grantMetadata.player_summary || null,
  };
};

const findTransactionOrThrow = async ({ referenceId, transactionContext }) => {
  const transaction = await TopupTransaction.findOne({
    where: { order_id: referenceId },
    transaction: transactionContext,
  });

  if (!transaction) {
    const error = new Error('Transaction not found');
    error.statusCode = 404;
    throw error;
  }

  return transaction;
};

const findWalletOrThrow = async ({ userId, transactionContext }) => {
  const wallet = await Wallet.findOne({
    where: { user_id: userId },
    transaction: transactionContext,
  });

  if (!wallet) {
    const error = new Error('Wallet not found');
    error.statusCode = 404;
    throw error;
  }

  return wallet;
};

const markTransactionPaid = async ({
  transaction,
  transactionContext,
  providerStatus,
  providerAmount,
  providerReference,
  providerEventName,
  occurredAt,
  ipAddress,
  userAgent,
}) => {
  const metadata = buildPaymentMetadata({
    metadata: getTransactionMetadata(transaction),
    state: 'paid',
    providerStatus,
    providerAmount,
    providerReference,
    providerEventName,
    timestampKey: 'paid_at',
    timestampValue: occurredAt,
  });

  await saveTransaction({
    transaction,
    transactionContext,
    status: 'paid',
    externalRef: providerReference,
    metadata,
  });

  await writeAuditLog({
    transaction,
    transactionContext,
    action: 'TOPUP_PAID',
    changes: {
      status: 'paid',
      provider_reference: providerReference,
      provider_amount: Number(providerAmount || transaction.amount || 0),
    },
    ipAddress,
    userAgent,
  });
};

const markTransactionGranting = async ({
  transaction,
  transactionContext,
  grantType,
  grantAmount,
  occurredAt,
  ipAddress,
  userAgent,
}) => {
  const metadata = buildGrantMetadata({
    metadata: getTransactionMetadata(transaction),
    state: 'granting',
    details: {
      requested_at: occurredAt,
      requested_grant_amount: grantAmount,
      grant_type: grantType,
    },
  });

  await saveTransaction({
    transaction,
    transactionContext,
    status: 'granting',
    externalRef: transaction.external_ref,
    metadata,
  });

  await writeAuditLog({
    transaction,
    transactionContext,
    action: 'TOPUP_GRANTING',
    changes: {
      status: 'granting',
      game_uid: transaction.game_uid,
      grant_type: grantType,
      requested_grant_amount: grantAmount,
    },
    ipAddress,
    userAgent,
  });

  return metadata;
};

const markTransactionManualReview = async ({
  transaction,
  transactionContext,
  grantResult,
  ipAddress,
  userAgent,
}) => {
  const metadata = buildGrantMetadata({
    metadata: getTransactionMetadata(transaction),
    state: grantResult.state || 'needs_manual_review',
    details: {
      grant_id: grantResult.grant_id || null,
      acknowledged_at: null,
      review_reason: grantResult.reason || 'grant_not_acknowledged',
      player_summary: grantResult.player_summary || null,
    },
  });

  await saveTransaction({
    transaction,
    transactionContext,
    status: 'needs_manual_review',
    externalRef: transaction.external_ref,
    metadata,
  });

  await writeAuditLog({
    transaction,
    transactionContext,
    action: 'TOPUP_NEEDS_MANUAL_REVIEW',
    changes: {
      status: 'needs_manual_review',
      game_uid: transaction.game_uid,
      grant_id: grantResult.grant_id || null,
      reason: grantResult.reason || 'grant_not_acknowledged',
    },
    ipAddress,
    userAgent,
  });
};

const applyWalletGrant = async ({
  wallet,
  transaction,
  transactionContext,
  referenceId,
  grantType,
  grantAmount,
  grantBreakdown,
}) => {
  const coinsDelta = Number(grantBreakdown?.coins || 0);
  const gemsDelta = Number(grantBreakdown?.gems || 0);

  if (coinsDelta > 0) {
    await wallet.increment('balance', {
      by: coinsDelta,
      transaction: transactionContext,
    });
  }

  if (gemsDelta > 0) {
    await wallet.increment('gems', {
      by: gemsDelta,
      transaction: transactionContext,
    });
  }

  return GrantLedger.create(
    {
      transaction_id: transaction.id,
      wallet_id: wallet.id,
      amount: grantAmount,
      type: 'credit',
      reference: `TOPUP_AIRWALLEX_${referenceId}`,
      description: `Top-up ${grantType} via Airwallex`,
    },
    { transaction: transactionContext },
  );
};

const markTransactionSuccess = async ({
  transaction,
  transactionContext,
  grantResult,
  grantType,
  grantAmount,
  referenceId,
  ipAddress,
  userAgent,
}) => {
  const metadata = buildGrantMetadata({
    metadata: getTransactionMetadata(transaction),
    state: 'success',
    details: {
      grant_id: grantResult.grant_id,
      acknowledged_at: grantResult.granted_at,
      player_summary: grantResult.player_summary || null,
      receipt: grantResult.receipt || null,
    },
  });

  await saveTransaction({
    transaction,
    transactionContext,
    status: 'success',
    externalRef: transaction.external_ref,
    metadata,
  });

  await writeAuditLog({
    transaction,
    transactionContext,
    action: 'TOPUP_SUCCESS',
    changes: {
      amount_added: grantAmount,
      type: grantType,
      reference_id: referenceId,
      grant_id: grantResult.grant_id,
      game_uid: transaction.game_uid,
    },
    ipAddress,
    userAgent,
  });
};

const handleSuccessfulSettlement = async ({
  transaction,
  transactionContext,
  providerStatus,
  providerAmount,
  providerReference,
  providerEventName,
  referenceId,
  ipAddress,
  userAgent,
}) => {
  const wallet = await findWalletOrThrow({
    userId: transaction.user_id,
    transactionContext,
  });
  const { grantAmount, grantType, productId, engineSku, grantBreakdown } = getGrantDetails(
    transaction,
    providerAmount,
  );
  const occurredAt = new Date().toISOString();

  await markTransactionPaid({
    transaction,
    transactionContext,
    providerStatus,
    providerAmount,
    providerReference,
    providerEventName,
    occurredAt,
    ipAddress,
    userAgent,
  });

  const grantingMetadata = await markTransactionGranting({
    transaction,
    transactionContext,
    grantType,
    grantAmount,
    occurredAt,
    ipAddress,
    userAgent,
  });

  const grantResult = await submitGrant({
    orderId: transaction.order_id,
    gameUid: transaction.game_uid,
    grantType,
    grantAmount,
    productId,
    engineSku,
    currency: transaction.currency,
    paymentProvider: grantingMetadata.provider || 'airwallex',
    providerReference,
  });

  if (grantResult.state !== 'success') {
    await markTransactionManualReview({
      transaction,
      transactionContext,
      grantResult,
      ipAddress,
      userAgent,
    });

    return {
      state: 'needs_manual_review',
      transaction,
      grantResult,
    };
  }

  const ledgerEntry = await applyWalletGrant({
    wallet,
    transaction,
    transactionContext,
    referenceId,
    grantType,
    grantAmount,
    grantBreakdown,
  });

  await markTransactionSuccess({
    transaction,
    transactionContext,
    grantResult,
    grantType,
    grantAmount,
    referenceId,
    ipAddress,
    userAgent,
  });

  return {
    state: 'success',
    transaction,
    ledgerEntry,
  };
};

const handleNonSuccessSettlement = async ({
  transaction,
  transactionContext,
  normalizedStatus,
  providerStatus,
  providerAmount,
  providerReference,
  providerEventName,
  referenceId,
  ipAddress,
  userAgent,
}) => {
  const metadata = buildPaymentMetadata({
    metadata: getTransactionMetadata(transaction),
    state: normalizedStatus,
    providerStatus,
    providerAmount,
    providerReference,
    providerEventName,
    timestampKey: 'updated_at',
    timestampValue: new Date().toISOString(),
  });

  await saveTransaction({
    transaction,
    transactionContext,
    status: normalizedStatus,
    externalRef: providerReference,
    metadata,
  });

  await writeAuditLog({
    transaction,
    transactionContext,
    action: TERMINAL_AUDIT_ACTIONS[normalizedStatus] || 'TOPUP_FAILED',
    changes: {
      status: normalizedStatus,
      reference_id: referenceId,
    },
    ipAddress,
    userAgent,
  });

  return {
    state: normalizedStatus,
    transaction,
  };
};

const withTransaction = async (callback) => {
  const transaction = await sequelize.transaction();
  try {
    const result = await callback(transaction);
    await transaction.commit();
    return result;
  } catch (error) {
    await transaction.rollback();
    if (error.name === 'SequelizeUniqueConstraintError') {
      return {
        state: 'already_processed',
      };
    }
    throw error;
  }
};

const _settleTopupInTransaction = async (
  {
    referenceId,
    providerStatus,
    providerAmount,
    externalRef,
    providerEventName,
    ipAddress,
    userAgent,
  },
  transactionContext,
) => {
  const transaction = await findTransactionOrThrow({
    referenceId,
    transactionContext,
  });

  if (transaction.status === 'success') {
    return {
      state: 'already_processed',
      transaction,
    };
  }

  const normalizedStatus = normalizeProviderStatus(providerStatus);
  const providerReference = externalRef || transaction.external_ref || null;

  if (normalizedStatus === 'success') {
    return handleSuccessfulSettlement({
      transaction,
      transactionContext,
      providerStatus,
      providerAmount,
      providerReference,
      providerEventName,
      referenceId,
      ipAddress,
      userAgent,
    });
  }

  return handleNonSuccessSettlement({
    transaction,
    transactionContext,
    normalizedStatus,
    providerStatus,
    providerAmount,
    providerReference,
    providerEventName,
    referenceId,
    ipAddress,
    userAgent,
  });
};

const settleTopup = async (settlementArgs) => {
  const normalizedStatus = normalizeProviderStatus(settlementArgs.providerStatus);

  if (!normalizedStatus) {
    const error = new Error('Unsupported payment status');
    error.statusCode = 400;
    throw error;
  }

  return withTransaction((transactionContext) =>
    _settleTopupInTransaction(settlementArgs, transactionContext),
  );
};

const generateInstantOrderId = () => {
  const prefix = 'INSTANT-';
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 100000);
  return `${prefix}${timestamp}-${random}`;
};

const instantTopup = async ({
  userId,
  productId,
  gameUid,
  paymentMethod = 'instant',
  ipAddress = null,
  userAgent = null,
}) => {
  const product = getPublishedProductById(productId);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  if (!gameUid) {
    const error = new Error('Game UID is required for instant top-up');
    error.statusCode = 400;
    throw error;
  }

  const orderId = generateInstantOrderId();
  const occurredAt = new Date().toISOString();

  return withTransaction(async (transactionContext) => {
    const user = await User.findByPk(userId, { transaction: transactionContext });
    if (!user) {
      const error = new Error('User not found');
      error.statusCode = 404;
      throw error;
    }

    const wallet = await findWalletOrThrow({
      userId,
      transactionContext,
    });

    const publishedProduct = buildPublishedProduct(product);
    const grantBreakdown = {
      coins: publishedProduct.grant.coins || 0,
      gems: publishedProduct.grant.gems || 0,
      powerups: publishedProduct.grant.powerups || {},
      summary: publishedProduct.grant.summary || null,
    };

    const primaryGrant = getPrimaryGrantSnapshot(
      grantBreakdown,
      publishedProduct.pricing.amount,
      publishedProduct.pricing.amount,
    );

    const coinsDelta = Number(grantBreakdown.coins || 0);
    const gemsDelta = Number(grantBreakdown.gems || 0);

    if (coinsDelta > 0) {
      await wallet.increment('balance', {
        by: coinsDelta,
        transaction: transactionContext,
      });
    }

    if (gemsDelta > 0) {
      await wallet.increment('gems', {
        by: gemsDelta,
        transaction: transactionContext,
      });
    }

    const grantResult = await submitGrant({
      orderId,
      gameUid,
      grantType: primaryGrant.grantType,
      grantAmount: primaryGrant.grantAmount,
      productId: product.id,
      engineSku: publishedProduct.grant.engine_sku,
      currency: publishedProduct.pricing.currency,
      paymentProvider: PAYMENT_PROVIDER,
      providerReference: `instant_${orderId}`,
    });

    const persistedTransaction = await TopupTransaction.create(
      {
        user_id: userId,
        order_id: orderId,
        amount: publishedProduct.pricing.amount,
        currency: publishedProduct.pricing.currency,
        status: 'success',
        payment_method: paymentMethod,
        external_ref: `instant_${orderId}`,
        game_uid: gameUid,
        metadata: JSON.stringify({
          provider: PAYMENT_PROVIDER,
          product_id: product.id,
          product_name: product.name,
          gems_amount: publishedProduct.grant.gems,
          coins_amount: publishedProduct.grant.coins,
          grant_type: primaryGrant.grantType,
          grant_amount: primaryGrant.grantAmount,
          grant_breakdown: grantBreakdown,
          instant: true,
          checkout: buildCheckoutMetadata({
            orderId,
            userId,
            paymentMethod,
            publishedProduct,
            paymentSession: {
              paymentUrl: null,
              providerReference: `instant_${orderId}`,
              metadata: { mock: true, requestId: `instant_${orderId}` },
            },
            gameUid,
          }),
          grant: publishedProduct.grant,
          bonus_policy: publishedProduct.bonus_policy,
          catalog_version: publishedProduct.catalog_version,
          pricing: publishedProduct.pricing,
        }),
      },
      { transaction: transactionContext },
    );

    const ledgerEntry = await GrantLedger.create(
      {
        transaction_id: persistedTransaction.id,
        wallet_id: wallet.id,
        amount: primaryGrant.grantAmount,
        type: 'credit',
        reference: `INSTANT_${orderId.toUpperCase()}`,
        description: `Instant top-up ${primaryGrant.grantType} via ${paymentMethod}`,
      },
      { transaction: transactionContext },
    );

    await AuditLog.create(
      {
        user_id: userId,
        action: 'TOPUP_INSTANT_SUCCESS',
        entity_type: 'TopupTransaction',
        entity_id: orderId,
        changes: JSON.stringify({
          product_id: product.id,
          product_name: product.name,
          grant_type: primaryGrant.grantType,
          grant_amount: primaryGrant.grantAmount,
          coins_added: coinsDelta,
          gems_added: gemsDelta,
          game_uid: gameUid,
          payment_method: paymentMethod,
        }),
        ip_address: ipAddress,
        user_agent: userAgent,
      },
      { transaction: transactionContext },
    );

    return {
      state: 'success',
      order_id: orderId,
      product_id: product.id,
      product_name: product.name,
      grant_type: primaryGrant.grantType,
      grant_amount: primaryGrant.grantAmount,
      coins_added: coinsDelta,
      gems_added: gemsDelta,
      wallet_balance: Number(wallet.balance || 0),
      wallet_gems: Number(wallet.gems || 0),
      catalog_version: publishedProduct.catalog_version,
      grant_breakdown: grantBreakdown,
      receipt: grantResult.receipt,
    };
  });
};

module.exports = {
  serializeTransaction,
  settleTopup,
  instantTopup,
};

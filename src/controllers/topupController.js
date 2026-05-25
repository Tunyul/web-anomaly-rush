const { TopupTransaction, AuditLog, User, sequelize } = require('../models');
const logger = require('../config/logger');
const config = require('../config/env');
const {
  serializeTransaction,
  settleTopup,
  instantTopup,
} = require('../services/topupSettlementService');
const { validationResult } = require('express-validator');
const {
  createPaymentSession,
  verifyWebhookSignature,
  extractWebhookData,
  isAirwallexConfigured,
  isAirwallexMockMode,
} = require('../services/airwallexService');
const {
  getPublishedProductById,
  isSupportedPaymentMethod,
  buildCheckoutMetadata,
  PAYMENT_PROVIDER,
} = require('../utils/catalogPolicy');

// --- 1. Create Top-up Order ---
exports.createOrder = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { product_id, payment_method } = req.body;
  const userId = req.user.id; // From JWT

  // Validate Product
  const product = getPublishedProductById(product_id);
  if (!product) {
    return res.status(400).json({ error: 'Invalid Product ID' });
  }

  if (!product.live) {
    return res.status(409).json({ error: 'Product is not available for live checkout yet.' });
  }

  try {
    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.game_uid || !user.game_uid_verified) {
      return res.status(403).json({
        error: 'Verified game UID is required before creating an order.',
      });
    }

    // Generate Unique Order ID
    const orderId = `TOPUP-${Date.now()}-${userId}`;
    const selectedPaymentMethod = payment_method || 'card';

    if (!isSupportedPaymentMethod(selectedPaymentMethod)) {
      return res.status(400).json({ error: 'Unsupported payment method' });
    }

    const paymentSession = await createPaymentSession({
      orderId,
      amount: product.pricing.amount,
      currency: product.pricing.currency,
      userId,
      product,
      paymentMethod: selectedPaymentMethod,
    });

    if (!paymentSession.paymentUrl && !paymentSession.metadata?.mock) {
      const providerError = new Error('Airwallex checkout URL was not returned');
      providerError.statusCode = 502;
      throw providerError;
    }

    const t = await sequelize.transaction();

    try {
      const lockedUser = await User.findByPk(userId, {
        transaction: t,
        lock: t.LOCK.SHARE,
      });

      if (
        !lockedUser ||
        !lockedUser.game_uid ||
        !lockedUser.game_uid_verified ||
        lockedUser.game_uid !== user.game_uid
      ) {
        await t.rollback();
        return res
          .status(409)
          .json({ error: 'Account UID state changed during checkout. Please try again.' });
      }

      const checkoutMetadata = buildCheckoutMetadata({
        orderId,
        userId,
        paymentMethod: selectedPaymentMethod,
        publishedProduct: product,
        paymentSession,
        gameUid: lockedUser.game_uid,
      });

      // Create Pending Transaction
      const persistedStatus = 'pending';

      await TopupTransaction.create(
        {
          user_id: userId,
          order_id: orderId,
          amount: product.pricing.amount,
          currency: product.pricing.currency,
          status: persistedStatus,
          payment_method: selectedPaymentMethod,
          external_ref: paymentSession.providerReference || null,
          game_uid: lockedUser.game_uid,
          metadata: JSON.stringify({
            provider: PAYMENT_PROVIDER,
            product_id: product.id,
            product_name: product.name,
            gems_amount: product.amount,
            game_uid: lockedUser.game_uid,
            payment_url: paymentSession.paymentUrl,
            provider_reference: paymentSession.providerReference,
            provider_mock: Boolean(paymentSession.metadata?.mock),
            category: product.category,
            catalog_version: product.catalog_version,
            pricing: product.pricing,
            grant: product.grant,
            bonus_policy: product.bonus_policy,
            checkout: checkoutMetadata,
          }),
        },
        { transaction: t },
      );

      // Log Audit
      await AuditLog.create(
        {
          user_id: userId,
          action: 'TOPUP_INIT',
          entity_type: 'TopupTransaction',
          entity_id: orderId,
          changes: JSON.stringify({
            product_id,
            amount: product.pricing.amount,
            currency: product.pricing.currency,
            payment_method: selectedPaymentMethod,
          }),
          ip_address: req.ip,
        },
        { transaction: t },
      );

      await t.commit();

      logger.info(`Topup order created: ${orderId} by user ${userId}`);

      res.status(201).json({
        order_id: orderId,
        amount: product.pricing.amount,
        currency: product.pricing.currency,
        payment_url: paymentSession.paymentUrl,
        status: 'created',
        order_state: 'created',
        transaction_status: persistedStatus,
        payment_state: persistedStatus,
        provider: PAYMENT_PROVIDER,
        game_uid: lockedUser.game_uid,
        mock_mode: Boolean(paymentSession.metadata?.mock),
        product_id: product.id,
        product_name: product.name,
        catalog_version: product.catalog_version,
        bonus_policy: product.bonus_policy,
        grant: product.grant,
        tracking_url: `/orders/${encodeURIComponent(orderId)}`,
      });
    } catch (innerError) {
      await t.rollback();
      throw innerError;
    }
  } catch (error) {
    next(error);
  }
};

// --- 2. Webhook Handler (Callback from Airwallex) ---
exports.handleWebhook = async (req, res, next) => {
  const payload = req.body;

  if (
    !verifyWebhookSignature({
      rawBody: req.rawBody,
      headers: req.headers,
      payload,
    })
  ) {
    logger.warn('Invalid webhook signature attempt');
    return res.status(403).json({ error: 'Invalid signature' });
  }

  const { referenceId, providerStatus, providerAmount, externalRef, eventName } =
    extractWebhookData(payload);

  if (!referenceId || !providerStatus) {
    return res.status(400).json({ error: 'Unsupported webhook payload' });
  }

  logger.info(`Webhook received: ${referenceId} - ${providerStatus}`);

  try {
    const result = await settleTopup({
      referenceId,
      providerStatus,
      providerAmount,
      externalRef: externalRef || 'airwallex-ref',
      providerEventName: eventName || null,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    if (result.state === 'already_processed') {
      return res.status(200).json({ status: 'ok', state: 'already_processed' });
    }

    res.status(200).json({ status: 'ok', state: result.state });
  } catch (error) {
    next(error);
  }
};

exports.simulateSuccess = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  if (config.env !== 'development' || (!isAirwallexMockMode() && isAirwallexConfigured())) {
    return res.status(404).json({ error: 'Not found' });
  }

  const { order_id } = req.body;

  try {
    const transaction = await TopupTransaction.findOne({
      where: {
        order_id,
        user_id: req.user.id,
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    const result = await settleTopup({
      referenceId: transaction.order_id,
      providerStatus: 'SUCCESS',
      providerAmount: Number(transaction.amount),
      externalRef: `DEV-${Date.now()}`,
      providerEventName: 'manual.simulate.success',
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    res.json({
      status: result.state,
      order_id: transaction.order_id,
    });
  } catch (error) {
    next(error);
  }
};

exports.getOrder = async (req, res, next) => {
  try {
    const transaction = await TopupTransaction.findOne({
      where: {
        order_id: req.params.order_id,
        user_id: req.user.id,
      },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({
      ...serializeTransaction(transaction),
      order_state: transaction.status,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/v1/topup/instant - Instant top-up (direct grant without payment redirect)
exports.instantTopup = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { product_id, game_uid, payment_method } = req.body;
  const userId = req.user.id;

  if (!product_id) {
    return res.status(400).json({ error: 'product_id is required' });
  }

  const targetGameUid = game_uid || req.user.game_uid;
  if (!targetGameUid) {
    return res.status(400).json({ error: 'Game UID is required' });
  }

  try {
    const result = await instantTopup({
      userId,
      productId: product_id,
      gameUid: targetGameUid,
      paymentMethod: payment_method || 'instant',
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/v1/topup/orders - List all orders for authenticated user
exports.listOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { status, limit = 20, offset = 0 } = req.query;

    const whereClause = { user_id: userId };
    if (status) {
      whereClause.status = status;
    }

    const { count, rows } = await TopupTransaction.findAndCountAll({
      where: whereClause,
      order: [['createdAt', 'DESC']],
      limit: parseInt(limit, 10),
      offset: parseInt(offset, 10),
    });

    res.json({
      success: true,
      data: rows.map((t) => ({
        ...serializeTransaction(t),
        order_state: t.status,
      })),
      pagination: {
        total: count,
        limit: parseInt(limit, 10),
        offset: parseInt(offset, 10),
      },
    });
  } catch (error) {
    next(error);
  }
};

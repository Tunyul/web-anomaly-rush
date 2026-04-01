const { TopupTransaction, AuditLog, User, sequelize } = require('../models');
const products = require('../utils/products');
const logger = require('../config/logger');
const config = require('../config/env');
const { settleTopup } = require('../services/topupSettlementService');
const { validationResult } = require('express-validator');
const {
  createPaymentSession,
  verifyWebhookSignature,
  extractWebhookData,
  isAirwallexConfigured,
  isAirwallexMockMode,
} = require('../services/airwallexService');

// --- 1. Create Top-up Order ---
exports.createOrder = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { product_id, payment_method } = req.body;
  const userId = req.user.id; // From JWT

  // Validate Product
  const product = products.find((p) => p.id === product_id);
  if (!product) {
    return res.status(400).json({ error: 'Invalid Product ID' });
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
    const paymentSession = await createPaymentSession({
      orderId,
      amount: product.price,
      currency: product.currency,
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

      // Create Pending Transaction
      await TopupTransaction.create(
        {
          user_id: userId,
          order_id: orderId,
          amount: product.price,
          currency: product.currency,
          status: 'pending',
          payment_method: selectedPaymentMethod,
          external_ref: paymentSession.providerReference || null,
          game_uid: lockedUser.game_uid,
          metadata: JSON.stringify({
            provider: 'airwallex',
            product_id: product.id,
            product_name: product.name,
            gems_amount: product.amount,
            game_uid: lockedUser.game_uid,
            payment_url: paymentSession.paymentUrl,
            provider_reference: paymentSession.providerReference,
            provider_mock: Boolean(paymentSession.metadata?.mock),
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
          changes: JSON.stringify({ product_id, amount: product.price }),
          ip_address: req.ip,
        },
        { transaction: t },
      );

      await t.commit();

      logger.info(`Topup order created: ${orderId} by user ${userId}`);

      res.status(201).json({
        order_id: orderId,
        amount: product.price,
        currency: product.currency,
        payment_url: paymentSession.paymentUrl,
        status: 'pending',
        provider: 'airwallex',
        game_uid: lockedUser.game_uid,
        mock_mode: Boolean(paymentSession.metadata?.mock),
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

  const { referenceId, providerStatus, providerAmount, externalRef } = extractWebhookData(payload);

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

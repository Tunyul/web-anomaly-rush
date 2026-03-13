const { TopupTransaction, GrantLedger, Wallet, AuditLog, sequelize } = require('../models');
const crypto = require('crypto');
const products = require('../utils/products');
const logger = require('../config/logger');
const config = require('../config/env');

// --- Helper: Verify AirWallet Signature ---
const verifySignature = (payload, signature) => {
  const secret = config.airwalletSecret;
  if (!secret) return false;

  const hmac = crypto.createHmac('sha256', secret);
  const calculatedSignature = hmac.update(JSON.stringify(payload)).digest('hex');
  
  return crypto.timingSafeEqual(
    Buffer.from(signature), 
    Buffer.from(calculatedSignature)
  );
};

// --- 1. Create Top-up Order ---
exports.createOrder = async (req, res, next) => {
  const { product_id, payment_method } = req.body;
  const userId = req.user.id; // From JWT

  // Validate Product
  const product = products.find(p => p.id === product_id);
  if (!product) {
      return res.status(400).json({ error: 'Invalid Product ID' });
  }

  const t = await sequelize.transaction();

  try {
    // Generate Unique Order ID
    const orderId = `TOPUP-${Date.now()}-${userId}`;

    // Create Pending Transaction
    await TopupTransaction.create({
      user_id: userId,
      order_id: orderId,
      amount: product.price, 
      status: 'pending',
      payment_method: payment_method || 'airwallet',
      metadata: JSON.stringify({ 
          provider: 'airwallet',
          product_id: product.id,
          product_name: product.name,
          gems_amount: product.amount
      })
    }, { transaction: t });

    // Log Audit
    await AuditLog.create({
      user_id: userId,
      action: 'TOPUP_INIT',
      entity_type: 'TopupTransaction',
      entity_id: orderId,
      changes: JSON.stringify({ product_id, amount: product.price }),
      ip_address: req.ip
    }, { transaction: t });

    await t.commit();

    logger.info(`Topup order created: ${orderId} by user ${userId}`);

    // Simulation Response
    res.status(201).json({
      message: 'Order created successfully',
      data: {
        order_id: orderId,
        amount: product.price,
        payment_url: `https://airwallet-dummy-url.com/pay?order_id=${orderId}`
      }
    });

  } catch (error) {
    await t.rollback();
    next(error);
  }
};

// --- 2. Webhook Handler (Callback from AirWallet) ---
exports.handleWebhook = async (req, res, next) => {
  const payload = req.body;
  const signature = req.headers['x-airwallet-signature'];

  // 1. Validate Signature
  // if (!verifySignature(payload, signature)) {
  //   logger.warn('Invalid webhook signature attempt');
  //   return res.status(403).json({ error: 'Invalid Signature' });
  // }

  const { reference_id, status, amount } = payload; 
  
  logger.info(`Webhook received: ${reference_id} - ${status}`);

  try {
    const transaction = await TopupTransaction.findOne({ 
        where: { order_id: reference_id } 
    });

    if (!transaction) {
        return res.status(404).json({ error: 'Transaction not found' });
    }

    if (transaction.status === 'success') {
        return res.status(200).json({ message: 'Transaction already processed' });
    }

    const t = await sequelize.transaction();

    try {
        if (status === 'PAID' || status === 'SUCCESS') {
            // 2. Update Transaction Status
            transaction.status = 'success';
            transaction.external_ref = payload.transaction_id || 'airwallet-ref';
            await transaction.save({ transaction: t });

            // 3. Grant Balance/Gems
            const wallet = await Wallet.findOne({ where: { user_id: transaction.user_id } });
            
            const metadata = JSON.parse(transaction.metadata || '{}');
            let grantAmount = 0;
            let grantType = 'balance';

            if (metadata.product_id) {
                // Gems Purchase
                const product = products.find(p => p.id === metadata.product_id);
                grantAmount = product ? product.amount : (metadata.gems_amount || 0);
                grantType = 'gems';
                await wallet.increment('gems', { by: grantAmount, transaction: t });
            } else {
                // Balance Topup
                grantAmount = amount;
                await wallet.increment('balance', { by: grantAmount, transaction: t });
            }

            // 4. Ledger Entry
            await GrantLedger.create({
                transaction_id: transaction.id,
                wallet_id: wallet.id,
                amount: grantAmount,
                type: 'credit',
                reference: `TOPUP_AIRWALLET_${reference_id}`,
                description: `Top-up ${grantType} via AirWallet`
            }, { transaction: t });

            // 5. Audit Log
            await AuditLog.create({
                user_id: transaction.user_id,
                action: 'TOPUP_SUCCESS',
                entity_type: 'Wallet',
                entity_id: wallet.id.toString(),
                changes: JSON.stringify({ amount_added: grantAmount, type: grantType }),
                ip_address: req.ip
            }, { transaction: t });

        } else if (status === 'FAILED' || status === 'EXPIRED') {
            transaction.status = 'failed';
            await transaction.save({ transaction: t });
        }

        await t.commit();
        res.status(200).json({ status: 'ok' });

    } catch (error) {
        await t.rollback();
        // Handle duplicate entry gracefully
        if (error.name === 'SequelizeUniqueConstraintError') {
           logger.warn(`Duplicate webhook processing for ${reference_id}`);
           return res.status(200).json({ message: 'Event already processed' });
        }
        throw error; // Re-throw to outer catch
    }

  } catch (error) {
    next(error);
  }
};

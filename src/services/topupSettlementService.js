const {
  TopupTransaction,
  GrantLedger,
  Wallet,
  AuditLog,
  sequelize,
} = require('../models');
const products = require('../utils/products');

const SUCCESS_STATUSES = new Set(['PAID', 'SUCCESS']);
const FAILED_STATUSES = new Set(['FAILED']);
const EXPIRED_STATUSES = new Set(['EXPIRED']);

const safeParseJson = (value) => {
  if (!value) {
    return {};
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    return {};
  }
};

const normalizeProviderStatus = (status) => {
  const normalized = String(status || '').trim().toUpperCase();

  if (SUCCESS_STATUSES.has(normalized)) {
    return 'success';
  }

  if (FAILED_STATUSES.has(normalized)) {
    return 'failed';
  }

  if (EXPIRED_STATUSES.has(normalized)) {
    return 'expired';
  }

  return null;
};

const getGrantDetails = (transaction, providerAmount) => {
  const metadata = safeParseJson(transaction.metadata);

  if (metadata.product_id) {
    const product = products.find((item) => item.id === metadata.product_id);

    return {
      grantType: 'gems',
      grantAmount: product ? product.amount : Number(metadata.gems_amount || 0),
      productId: metadata.product_id,
      productName: metadata.product_name || (product && product.name) || null,
    };
  }

  return {
    grantType: 'balance',
    grantAmount: Number(providerAmount || transaction.amount || 0),
    productId: null,
    productName: null,
  };
};

const serializeTransaction = (transaction) => {
  const metadata = safeParseJson(transaction.metadata);
  const ledgerEntry = transaction.ledger_entry || null;
  const inferredGrantType = metadata.product_id ? 'gems' : 'balance';
  const requestedGrantAmount = metadata.product_id
    ? Number(metadata.gems_amount || 0)
    : Number(transaction.amount || 0);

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
    requested_grant_amount: requestedGrantAmount,
    grant_type: inferredGrantType,
    created_at: transaction.createdAt,
    updated_at: transaction.updatedAt,
    settled_at: ledgerEntry ? ledgerEntry.createdAt : null,
  };
};

const settleTopup = async ({
  referenceId,
  providerStatus,
  providerAmount,
  externalRef,
  ipAddress,
  userAgent,
}) => {
  const normalizedStatus = normalizeProviderStatus(providerStatus);

  if (!normalizedStatus) {
    const error = new Error('Unsupported payment status');
    error.statusCode = 400;
    throw error;
  }

  const transactionContext = await sequelize.transaction();

  try {
    const transaction = await TopupTransaction.findOne({
      where: { order_id: referenceId },
      transaction: transactionContext,
    });

    if (!transaction) {
      const error = new Error('Transaction not found');
      error.statusCode = 404;
      throw error;
    }

    if (transaction.status === 'success') {
      await transactionContext.rollback();

      return {
        state: 'already_processed',
        transaction,
      };
    }

    if (normalizedStatus === 'success') {
      const wallet = await Wallet.findOne({
        where: { user_id: transaction.user_id },
        transaction: transactionContext,
      });

      if (!wallet) {
        const error = new Error('Wallet not found');
        error.statusCode = 404;
        throw error;
      }

      const { grantAmount, grantType } = getGrantDetails(transaction, providerAmount);

      transaction.status = 'success';
      transaction.external_ref = externalRef || transaction.external_ref || null;
      await transaction.save({ transaction: transactionContext });

      if (grantType === 'gems') {
        await wallet.increment('gems', {
          by: grantAmount,
          transaction: transactionContext,
        });
      } else {
        await wallet.increment('balance', {
          by: grantAmount,
          transaction: transactionContext,
        });
      }

      const ledgerEntry = await GrantLedger.create(
        {
          transaction_id: transaction.id,
          wallet_id: wallet.id,
          amount: grantAmount,
          type: 'credit',
          reference: `TOPUP_AIRWALLEX_${referenceId}`,
          description: `Top-up ${grantType} via Airwallex`,
        },
        { transaction: transactionContext }
      );

      await AuditLog.create(
        {
          user_id: transaction.user_id,
          action: 'TOPUP_SUCCESS',
          entity_type: 'Wallet',
          entity_id: wallet.id.toString(),
          changes: JSON.stringify({
            amount_added: grantAmount,
            type: grantType,
            reference_id: referenceId,
          }),
          ip_address: ipAddress,
          user_agent: userAgent,
        },
        { transaction: transactionContext }
      );

      await transactionContext.commit();

      return {
        state: 'success',
        transaction,
        ledgerEntry,
      };
    }

    transaction.status = normalizedStatus;
    transaction.external_ref = externalRef || transaction.external_ref || null;
    await transaction.save({ transaction: transactionContext });

    await AuditLog.create(
      {
        user_id: transaction.user_id,
        action: normalizedStatus === 'expired' ? 'TOPUP_EXPIRED' : 'TOPUP_FAILED',
        entity_type: 'TopupTransaction',
        entity_id: transaction.order_id,
        changes: JSON.stringify({
          status: normalizedStatus,
          reference_id: referenceId,
        }),
        ip_address: ipAddress,
        user_agent: userAgent,
      },
      { transaction: transactionContext }
    );

    await transactionContext.commit();

    return {
      state: normalizedStatus,
      transaction,
    };
  } catch (error) {
    await transactionContext.rollback();

    if (error.name === 'SequelizeUniqueConstraintError') {
      return {
        state: 'already_processed',
      };
    }

    throw error;
  }
};

module.exports = {
  serializeTransaction,
  settleTopup,
};

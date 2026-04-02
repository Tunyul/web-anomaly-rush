const { Op } = require('sequelize');
const { User, Wallet, TopupTransaction, GrantLedger, AuditLog, sequelize } = require('../models');
const { serializeTransaction } = require('../services/topupSettlementService');
const { settleTopup } = require('../services/topupSettlementService');
const config = require('../config/env');
const { isAirwallexConfigured, isAirwallexMockMode } = require('../services/airwallexService');

const ADMIN_OVERVIEW_LIMITS = Object.freeze({
  users: 16,
  transactions: 24,
  auditLogs: 24,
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

const serializeAdminUser = (user) => ({
  id: user.id,
  username: user.username,
  email: user.email,
  role: user.role,
  is_active: Boolean(user.is_active),
  game_uid: user.game_uid || null,
  game_uid_verified: Boolean(user.game_uid_verified),
  wallet_balance: Number(user.wallet?.balance || 0),
  wallet_gems: Number(user.wallet?.gems || 0),
  wallet_currency: user.wallet?.currency || 'IDR',
  created_at: user.createdAt,
  updated_at: user.updatedAt,
});

const serializeAdminTransaction = (transaction) => {
  const base = serializeTransaction(transaction);
  const metadata = safeParseJson(transaction.metadata);

  return {
    ...base,
    user_id: transaction.user_id,
    username: transaction.user?.username || null,
    email: transaction.user?.email || null,
    payment_url: metadata.payment_url || null,
    provider: metadata.provider || null,
    mock_mode: Boolean(metadata.provider_mock),
  };
};

const serializeAuditLog = (log) => ({
  id: log.id,
  action: log.action,
  entity_type: log.entity_type || null,
  entity_id: log.entity_id || null,
  user_id: log.user_id || null,
  username: log.user?.username || null,
  changes: safeParseJson(log.changes),
  ip_address: log.ip_address || null,
  created_at: log.createdAt,
});

const fetchAdminOverviewStats = async () => {
  const successStatuses = ['paid', 'granting', 'success'];

  const [
    totalUsers,
    activeUsers,
    verifiedUsers,
    pendingOrders,
    manualReviewOrders,
    successfulOrders,
    paidVolumeRaw,
  ] = await Promise.all([
    User.count(),
    User.count({ where: { is_active: true } }),
    User.count({ where: { game_uid_verified: true } }),
    TopupTransaction.count({ where: { status: 'pending' } }),
    TopupTransaction.count({ where: { status: 'needs_manual_review' } }),
    TopupTransaction.count({ where: { status: 'success' } }),
    TopupTransaction.sum('amount', {
      where: {
        status: {
          [Op.in]: successStatuses,
        },
      },
    }),
  ]);

  return {
    total_users: totalUsers,
    active_users: activeUsers,
    uid_verified_users: verifiedUsers,
    pending_orders: pendingOrders,
    manual_review_orders: manualReviewOrders,
    success_orders: successfulOrders,
    paid_volume: Number(paidVolumeRaw || 0),
  };
};

exports.getOverview = async (_req, res, next) => {
  try {
    const [stats, recentUsers, recentTransactions, recentAuditLogs] = await Promise.all([
      fetchAdminOverviewStats(),
      User.findAll({
        include: [{ model: Wallet, as: 'wallet', required: false }],
        order: [['createdAt', 'DESC']],
        limit: ADMIN_OVERVIEW_LIMITS.users,
      }),
      TopupTransaction.findAll({
        include: [
          { model: User, as: 'user', required: false, attributes: ['id', 'username', 'email'] },
          { model: GrantLedger, as: 'ledger_entry', required: false },
        ],
        order: [['createdAt', 'DESC']],
        limit: ADMIN_OVERVIEW_LIMITS.transactions,
      }),
      AuditLog.findAll({
        include: [{ model: User, as: 'user', required: false, attributes: ['id', 'username'] }],
        order: [['createdAt', 'DESC']],
        limit: ADMIN_OVERVIEW_LIMITS.auditLogs,
      }),
    ]);

    res.json({
      stats,
      recent_users: recentUsers.map(serializeAdminUser),
      recent_transactions: recentTransactions.map(serializeAdminTransaction),
      recent_audit_logs: recentAuditLogs.map(serializeAuditLog),
      actions: {
        can_simulate_success:
          config.env === 'development' && (isAirwallexMockMode() || !isAirwallexConfigured()),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getTransactions = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || ADMIN_OVERVIEW_LIMITS.transactions, 10);
    const statusFilter = req.query.status || 'all';

    const offset = (page - 1) * limit;

    const where = {};
    if (statusFilter !== 'all') {
      where.status = statusFilter;
    }

    const { count, rows } = await TopupTransaction.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', required: false, attributes: ['id', 'username', 'email'] },
        { model: GrantLedger, as: 'ledger_entry', required: false },
      ],
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    res.json({
      transactions: rows.map(serializeAdminTransaction),
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getAuditLogs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || ADMIN_OVERVIEW_LIMITS.auditLogs, 10);
    const offset = (page - 1) * limit;

    const { count, rows } = await AuditLog.findAndCountAll({
      include: [{ model: User, as: 'user', required: false, attributes: ['id', 'username'] }],
      order: [['createdAt', 'DESC']],
      limit,
      offset,
    });

    res.json({
      audit_logs: rows.map(serializeAuditLog),
      pagination: {
        totalItems: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.toggleUserActive = async (req, res, next) => {
  const transaction = await sequelize.transaction();

  try {
    const targetUser = await User.findByPk(req.params.userId, {
      include: [{ model: Wallet, as: 'wallet', required: false }],
      transaction,
    });

    if (!targetUser) {
      await transaction.rollback();
      return res.status(404).json({ error: 'User not found.' });
    }

    if (Number(targetUser.id) === Number(req.adminUser.id)) {
      await transaction.rollback();
      return res.status(400).json({ error: 'Admin cannot disable the current session user.' });
    }

    const previousState = Boolean(targetUser.is_active);
    targetUser.is_active = !previousState;
    await targetUser.save({ fields: ['is_active'], transaction });

    await AuditLog.create(
      {
        user_id: req.adminUser.id,
        action: 'ADMIN_USER_TOGGLE_ACTIVE',
        entity_type: 'User',
        entity_id: String(targetUser.id),
        changes: JSON.stringify({
          target_user_id: targetUser.id,
          previous_is_active: previousState,
          next_is_active: targetUser.is_active,
        }),
        ip_address: req.ip,
        user_agent: req.headers['user-agent'],
      },
      { transaction },
    );

    await transaction.commit();

    res.json({
      message: targetUser.is_active ? 'User activated.' : 'User disabled.',
      user: serializeAdminUser(targetUser),
    });
  } catch (error) {
    if (!transaction.finished) {
      await transaction.rollback();
    }
    next(error);
  }
};

exports.simulateTransactionSuccess = async (req, res, next) => {
  if (config.env !== 'development' || (!isAirwallexMockMode() && isAirwallexConfigured())) {
    return res.status(404).json({ error: 'Not found' });
  }

  try {
    const transaction = await TopupTransaction.findOne({
      where: { order_id: req.params.orderId },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found.' });
    }

    const result = await settleTopup({
      referenceId: transaction.order_id,
      providerStatus: 'SUCCESS',
      providerAmount: Number(transaction.amount),
      externalRef: `ADMIN-DEV-${Date.now()}`,
      ipAddress: req.ip,
      userAgent: req.headers['user-agent'],
    });

    const updatedTransaction = await TopupTransaction.findOne({
      where: { order_id: transaction.order_id },
      include: [
        { model: User, as: 'user', required: false, attributes: ['id', 'username', 'email'] },
        { model: GrantLedger, as: 'ledger_entry', required: false },
      ],
    });

    res.json({
      status: result.state,
      transaction: updatedTransaction ? serializeAdminTransaction(updatedTransaction) : null,
    });
  } catch (error) {
    next(error);
  }
};

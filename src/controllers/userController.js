const { User, Wallet, TopupTransaction, GrantLedger, AuditLog, sequelize } = require('../models');
const { Op } = require('sequelize');
const { serializeTransaction } = require('../services/topupSettlementService');
const { validationResult } = require('express-validator');
const { getPublishedCatalog } = require('../utils/catalogPolicy');
const {
  normalizeGameUid,
  startUidVerification,
  confirmUidVerification,
  serializeGameUidStatus,
} = require('../services/gameUidService');

exports.checkUser = async (req, res, next) => {
  try {
    const identifier = String(req.params.identifier || '').trim();

    if (!identifier) {
      return res.status(400).json({ error: 'Identifier is required' });
    }

    // Check by ID or Username
    const whereClause = {};
    if (/^\d+$/.test(identifier)) {
      whereClause[Op.or] = [{ id: identifier }, { username: identifier }];
    } else {
      whereClause.username = identifier;
    }

    const user = await User.findOne({
      where: whereClause,
      attributes: ['id', 'username'],
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      valid: true,
      username: user.username,
      id: user.id,
    });
  } catch (error) {
    next(error);
  }
};

exports.getWallet = async (req, res, next) => {
  try {
    const wallet = await Wallet.findOne({ where: { user_id: req.user.id } });

    if (!wallet) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    res.json({
      balance: wallet.balance,
      gems: wallet.gems,
      currency: wallet.currency,
    });
  } catch (error) {
    next(error);
  }
};

exports.getGameUid = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(serializeGameUidStatus(user, { includeChallenge: true }));
  } catch (error) {
    next(error);
  }
};

exports.linkGameUid = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const normalizedGameUid = normalizeGameUid(req.body.game_uid);

  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const existingLink = await User.findOne({
      where: {
        game_uid: normalizedGameUid,
        id: { [Op.ne]: user.id },
      },
    });

    if (existingLink) {
      await AuditLog.create({
        user_id: user.id,
        action: 'GAME_UID_LINK_REJECTED',
        entity_type: 'User',
        entity_id: user.id.toString(),
        changes: JSON.stringify({ game_uid: normalizedGameUid, reason: 'already_linked' }),
        ip_address: req.ip,
        user_agent: req.headers['user-agent'],
      });

      return res.status(409).json({ error: 'Game UID is already linked to another account.' });
    }

    const previousGameUid = user.game_uid || null;

    const challenge = startUidVerification({
      userId: user.id,
      gameUid: normalizedGameUid,
    });

    const transaction = await sequelize.transaction();

    try {
      const lockedUser = await User.findByPk(user.id, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      const concurrentLink = await User.findOne({
        where: {
          game_uid: normalizedGameUid,
          id: { [Op.ne]: lockedUser.id },
        },
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (concurrentLink) {
        await transaction.rollback();
        return res
          .status(409)
          .json({ error: 'Game UID was linked by another account during processing.' });
      }

      lockedUser.game_uid = normalizedGameUid;
      lockedUser.game_uid_verified = false;
      lockedUser.game_uid_verified_at = null;
      lockedUser.game_uid_link_method = 'challenge';
      await lockedUser.save({ transaction });

      await AuditLog.create(
        {
          user_id: lockedUser.id,
          action:
            previousGameUid && previousGameUid !== normalizedGameUid
              ? 'GAME_UID_RELINK_INIT'
              : 'GAME_UID_LINK_INIT',
          entity_type: 'User',
          entity_id: lockedUser.id.toString(),
          changes: JSON.stringify({
            previous_game_uid: previousGameUid,
            next_game_uid: normalizedGameUid,
            challenge_code: challenge.challenge_code,
          }),
          ip_address: req.ip,
          user_agent: req.headers['user-agent'],
        },
        { transaction },
      );

      await transaction.commit();

      res.json({
        message: 'Game UID linked. Complete the challenge and confirm verification.',
        ...serializeGameUidStatus(lockedUser, { includeChallenge: true }),
      });
    } catch (innerError) {
      await transaction.rollback();
      throw innerError;
    }
  } catch (error) {
    next(error);
  }
};

exports.verifyGameUid = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const user = await User.findByPk(req.user.id);

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.game_uid) {
      return res.status(400).json({ error: 'Link a game UID before verifying it.' });
    }

    const preflightGameUid = user.game_uid;

    const verification = confirmUidVerification({
      userId: user.id,
      gameUid: preflightGameUid,
      challengeToken: req.body.challenge_token,
    });

    const transaction = await sequelize.transaction();

    try {
      const lockedUser = await User.findByPk(user.id, {
        transaction,
        lock: transaction.LOCK.UPDATE,
      });

      if (lockedUser.game_uid !== preflightGameUid) {
        await transaction.rollback();
        return res
          .status(409)
          .json({ error: 'Account UID state changed during verification. Please restart.' });
      }

      lockedUser.game_uid_verified = true;
      lockedUser.game_uid_verified_at = verification.verified_at;
      await lockedUser.save({ transaction });

      await AuditLog.create(
        {
          user_id: lockedUser.id,
          action: 'GAME_UID_VERIFIED',
          entity_type: 'User',
          entity_id: lockedUser.id.toString(),
          changes: JSON.stringify({
            game_uid: normalizeGameUid(lockedUser.game_uid),
            verified_at: verification.verified_at,
          }),
          ip_address: req.ip,
          user_agent: req.headers['user-agent'],
        },
        { transaction },
      );

      await transaction.commit();

      res.json({
        message: 'Game UID verified successfully.',
        ...serializeGameUidStatus(lockedUser, { includeChallenge: false }),
      });
    } catch (innerError) {
      await transaction.rollback();
      throw innerError;
    }
  } catch (error) {
    next(error);
  }
};

exports.getTransactions = async (req, res, next) => {
  try {
    const transactions = await TopupTransaction.findAll({
      where: { user_id: req.user.id },
      include: [
        {
          model: GrantLedger,
          as: 'ledger_entry',
          required: false,
        },
      ],
      order: [['createdAt', 'DESC']],
    });

    res.json(transactions.map(serializeTransaction));
  } catch (error) {
    next(error);
  }
};

exports.getDashboardData = (req, res, next) => {
  try {
    const catalog = getPublishedCatalog({ includeRoadmap: false });
    const packages = catalog.map((product) => ({
      icon: product.icon_class || 'fa-gem',
      name: product.name,
      price: `Rp ${product.pricing.display_amount.toLocaleString('id-ID')}`,
    }));

    const missions = [
      {
        icon: 'fa-solid fa-trophy',
        name: 'Daily Login',
        desc: 'Login setiap hari untuk hadiah',
        progress: '3/7',
        completed: false,
      },
      {
        icon: 'fa-solid fa-coins',
        name: 'Top Up First',
        desc: 'Top up minimal Rp 5.000',
        progress: 'Rp 23.700',
        completed: true,
      },
      {
        icon: 'fa-solid fa-gem',
        name: 'Collect Gems',
        desc: 'Kumpulkan 1000 gems',
        progress: '750/1000',
        completed: false,
      },
    ];

    res.json({ packages, missions });
  } catch (error) {
    next(error);
  }
};

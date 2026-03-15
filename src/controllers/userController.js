const {
  User,
  Wallet,
  TopupTransaction,
  GrantLedger,
  AuditLog,
  sequelize,
} = require('../models');
const { Op } = require('sequelize');
const { serializeTransaction } = require('../services/topupSettlementService');
const { validationResult } = require('express-validator');
const {
  normalizeGameUid,
  startUidVerification,
  confirmUidVerification,
  serializeGameUidStatus,
} = require('../services/gameUidService');

exports.checkUser = async (req, res, next) => {
  try {
    const { identifier } = req.params;

    // Check by ID or Username
    const whereClause = {};
    if (!isNaN(identifier)) {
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
  const transaction = await sequelize.transaction();

  try {
    const user = await User.findByPk(req.user.id, { transaction });

    if (!user) {
      await transaction.rollback();
      return res.status(404).json({ error: 'User not found' });
    }

    const existingLink = await User.findOne({
      where: {
        game_uid: normalizedGameUid,
        id: { [Op.ne]: user.id },
      },
      transaction,
    });

    if (existingLink) {
      await AuditLog.create(
        {
          user_id: user.id,
          action: 'GAME_UID_LINK_REJECTED',
          entity_type: 'User',
          entity_id: user.id.toString(),
          changes: JSON.stringify({ game_uid: normalizedGameUid, reason: 'already_linked' }),
          ip_address: req.ip,
          user_agent: req.headers['user-agent'],
        },
        { transaction }
      );

      await transaction.commit();
      return res.status(409).json({ error: 'Game UID is already linked to another account.' });
    }

    const previousGameUid = user.game_uid || null;
    user.game_uid = normalizedGameUid;
    user.game_uid_verified = false;
    user.game_uid_verified_at = null;
    user.game_uid_link_method = 'challenge';
    await user.save({ transaction });

    const challenge = startUidVerification({
      userId: user.id,
      gameUid: normalizedGameUid,
    });

    await AuditLog.create(
      {
        user_id: user.id,
        action: previousGameUid && previousGameUid !== normalizedGameUid
          ? 'GAME_UID_RELINK_INIT'
          : 'GAME_UID_LINK_INIT',
        entity_type: 'User',
        entity_id: user.id.toString(),
        changes: JSON.stringify({
          previous_game_uid: previousGameUid,
          next_game_uid: normalizedGameUid,
          challenge_code: challenge.challenge_code,
        }),
        ip_address: req.ip,
        user_agent: req.headers['user-agent'],
      },
      { transaction }
    );

    await transaction.commit();

    res.json({
      message: 'Game UID linked. Complete the challenge and confirm verification.',
      ...serializeGameUidStatus(user, { includeChallenge: true }),
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

exports.verifyGameUid = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const transaction = await sequelize.transaction();

  try {
    const user = await User.findByPk(req.user.id, { transaction });

    if (!user) {
      await transaction.rollback();
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.game_uid) {
      await transaction.rollback();
      return res.status(400).json({ error: 'Link a game UID before verifying it.' });
    }

    const verification = confirmUidVerification({
      userId: user.id,
      gameUid: user.game_uid,
      challengeToken: req.body.challenge_token,
    });

    user.game_uid_verified = true;
    user.game_uid_verified_at = verification.verified_at;
    await user.save({ transaction });

    await AuditLog.create(
      {
        user_id: user.id,
        action: 'GAME_UID_VERIFIED',
        entity_type: 'User',
        entity_id: user.id.toString(),
        changes: JSON.stringify({
          game_uid: normalizeGameUid(user.game_uid),
          verified_at: verification.verified_at,
        }),
        ip_address: req.ip,
        user_agent: req.headers['user-agent'],
      },
      { transaction }
    );

    await transaction.commit();

    res.json({
      message: 'Game UID verified successfully.',
      ...serializeGameUidStatus(user, { includeChallenge: false }),
    });
  } catch (error) {
    await transaction.rollback();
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

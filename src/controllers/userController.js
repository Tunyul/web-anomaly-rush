const { User, Wallet, TopupTransaction, GrantLedger } = require('../models');
const { Op } = require('sequelize');
const { serializeTransaction } = require('../services/topupSettlementService');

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

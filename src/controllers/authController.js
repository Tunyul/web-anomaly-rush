const { User, Wallet, AuditLog, sequelize } = require('../models');
const bcrypt = require('bcrypt');
const { generateTokens, verifyRefreshToken } = require('../utils/auth');
const { validationResult } = require('express-validator');
const logger = require('../config/logger');

const AUTH_INVALID_LOGIN_RESPONSE = Object.freeze({
  error: 'Authentication failed.',
  code: 'AUTH_INVALID_LOGIN',
});

const AUTH_SESSION_INVALID_RESPONSE = Object.freeze({
  error: 'Authentication required.',
  code: 'AUTH_SESSION_INVALID',
});

const AUTH_REFRESH_REQUIRED_RESPONSE = Object.freeze({
  error: 'Refresh token is required.',
  code: 'AUTH_REFRESH_REQUIRED',
});

const serializeUser = (user) => ({
  id: user.id,
  username: user.username,
  role: user.role,
  email: user.email,
});

exports.register = async (req, res, next) => {
  // Validasi Input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, username, password } = req.body;
  const t = await sequelize.transaction();

  try {
    // 1. Check for duplicates
    const existingUser = await User.findOne({
      where: sequelize.or({ email }, { username }),
      transaction: t,
    });

    if (existingUser) {
      await t.rollback();
      return res.status(409).json({ error: 'Email or Username already in use.' });
    }

    // 2. Hash Password (Assuming User model hooks handle this, but explicit here is fine too)
    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(password, salt);

    // 3. Create User
    const newUser = await User.create({
      email,
      username,
      password_hash: passwordHash,
    }, { transaction: t });

    // 4. Create Wallet (Automatic on registration - UX Friendly)
    await Wallet.create({
      user_id: newUser.id,
      balance: 0,
    }, { transaction: t });

    // 5. Audit Log
    await AuditLog.create({
      user_id: newUser.id,
      action: 'REGISTER',
      entity_type: 'User',
      entity_id: newUser.id.toString(),
      ip_address: req.ip,
      user_agent: req.headers['user-agent'],
    }, { transaction: t });

    // Generate tokens before commit so config errors can still roll back cleanly.
    const tokens = generateTokens(newUser);

    await t.commit();

    logger.info(`New user registered: ${username} (${email})`);

    res.status(201).json({
      message: 'Registration successful',
      user: serializeUser(newUser),
      ...tokens,
    });

  } catch (error) {
    if (!t.finished) {
      await t.rollback();
    }
    next(error); // Pass to global error handler
  }
};

exports.login = async (req, res, next) => {
  const { identifier, password } = req.body;

  try {
    // Login with Email or Username
    const user = await User.findOne({
      where: sequelize.or({ email: identifier }, { username: identifier }),
    });

    if (!user) {
      return res.status(401).json(AUTH_INVALID_LOGIN_RESPONSE);
    }

    // Check Password
    // Assuming user model has checkPassword method, if not, use bcrypt.compare directly
    const isValid = await bcrypt.compare(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json(AUTH_INVALID_LOGIN_RESPONSE);
    }

    const tokens = generateTokens(user);

    // Audit Login (Async, no need to await for response speed, but catch errors)
    AuditLog.create({
      user_id: user.id,
      action: 'LOGIN',
      ip_address: req.ip,
      user_agent: req.headers['user-agent'],
    }).catch(err => logger.error('Audit log failed', err));

    logger.info(`User logged in: ${user.username}`);

    res.json({
      message: 'Login successful',
      user: serializeUser(user),
      ...tokens,
    });

  } catch (error) {
    next(error);
  }
};

exports.refresh = async (req, res, next) => {
  const refreshToken = String(req.body?.refreshToken || '').trim();

  if (!refreshToken) {
    return res.status(400).json(AUTH_REFRESH_REQUIRED_RESPONSE);
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json(AUTH_SESSION_INVALID_RESPONSE);
    }

    const tokens = generateTokens(user);

    res.json({
      message: 'Session refreshed',
      user: serializeUser(user),
      ...tokens,
    });
  } catch (_error) { // eslint-disable-line no-unused-vars
    res.status(401).json(AUTH_SESSION_INVALID_RESPONSE);
  }
};

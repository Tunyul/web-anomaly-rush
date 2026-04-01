const { User, Wallet, AuditLog, sequelize } = require('../models');
const { generateTokens, verifyRefreshToken } = require('../utils/auth');
const { hashPassword, verifyPassword } = require('../utils/passwords');
const { validationResult } = require('express-validator');
const config = require('../config/env');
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

const AUTH_LOGOUT_SUCCESS_RESPONSE = Object.freeze({
  message: 'Logout successful',
});

const serializeUser = (user) => ({
  id: user.id,
  username: user.username,
  role: user.role,
  email: user.email,
});

const buildRefreshCookieOptions = (rememberMe = false) => {
  const options = {
    httpOnly: true,
    sameSite: config.auth.refreshCookieSameSite,
    secure: config.auth.refreshCookieSecure,
    path: config.auth.refreshCookiePath,
  };

  if (rememberMe) {
    options.maxAge = config.auth.refreshCookieMaxAgeMs;
  }

  return options;
};

const clearRefreshCookie = (res) => {
  res.clearCookie(config.auth.refreshCookieName, {
    httpOnly: true,
    sameSite: config.auth.refreshCookieSameSite,
    secure: config.auth.refreshCookieSecure,
    path: config.auth.refreshCookiePath,
  });
};

const applyRefreshCookie = (res, refreshToken, rememberMe = false) => {
  res.cookie(config.auth.refreshCookieName, refreshToken, buildRefreshCookieOptions(rememberMe));
};

const buildAuthSuccessResponse = (user, accessToken, rememberMe = false, message) => ({
  message,
  user: serializeUser(user),
  accessToken,
  session: {
    remembered: rememberMe,
  },
});

exports.register = async (req, res, next) => {
  // Validasi Input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, username, password } = req.body;
  const rememberMe = Boolean(req.body?.rememberMe);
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

    // 2. Hash Password
    const passwordHash = await hashPassword(password);

    // 3. Create User
    const newUser = await User.create(
      {
        email,
        username,
        password_hash: passwordHash,
      },
      { transaction: t },
    );

    // 4. Create Wallet (Automatic on registration - UX Friendly)
    await Wallet.create(
      {
        user_id: newUser.id,
        balance: 0,
      },
      { transaction: t },
    );

    // 5. Audit Log
    await AuditLog.create(
      {
        user_id: newUser.id,
        action: 'REGISTER',
        entity_type: 'User',
        entity_id: newUser.id.toString(),
        ip_address: req.ip,
        user_agent: req.headers['user-agent'],
      },
      { transaction: t },
    );

    // Generate tokens before commit so config errors can still roll back cleanly.
    const tokens = generateTokens(newUser, { rememberMe });

    await t.commit();

    logger.info(`New user registered: ${username} (${email})`);

    applyRefreshCookie(res, tokens.refreshToken, rememberMe);
    res
      .status(201)
      .json(
        buildAuthSuccessResponse(
          newUser,
          tokens.accessToken,
          rememberMe,
          'Registration successful',
        ),
      );
  } catch (error) {
    if (!t.finished) {
      await t.rollback();
    }
    next(error); // Pass to global error handler
  }
};

exports.login = async (req, res, next) => {
  const { identifier, password } = req.body;
  const rememberMe = Boolean(req.body?.rememberMe);

  try {
    // Login with Email or Username
    const user = await User.findOne({
      where: sequelize.or({ email: identifier }, { username: identifier }),
    });

    if (!user) {
      return res.status(401).json(AUTH_INVALID_LOGIN_RESPONSE);
    }

    const passwordState = await verifyPassword(password, user.password_hash);

    if (!passwordState.valid) {
      return res.status(401).json(AUTH_INVALID_LOGIN_RESPONSE);
    }

    if (passwordState.needsRehash) {
      user.password_hash = await hashPassword(password);
      await user.save({ fields: ['password_hash'] });
    }

    const tokens = generateTokens(user, { rememberMe });

    // Audit Login (Async, no need to await for response speed, but catch errors)
    AuditLog.create({
      user_id: user.id,
      action: 'LOGIN',
      ip_address: req.ip,
      user_agent: req.headers['user-agent'],
    }).catch((err) => logger.error('Audit log failed', err));

    logger.info(`User logged in: ${user.username}`);

    applyRefreshCookie(res, tokens.refreshToken, rememberMe);
    res.json(buildAuthSuccessResponse(user, tokens.accessToken, rememberMe, 'Login successful'));
  } catch (error) {
    next(error);
  }
};

exports.refresh = async (req, res, _next) => {
  const refreshToken = String(
    req.cookies?.[config.auth.refreshCookieName] || req.body?.refreshToken || '',
  ).trim();

  if (!refreshToken) {
    clearRefreshCookie(res);
    return res.status(400).json(AUTH_REFRESH_REQUIRED_RESPONSE);
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);
    const user = await User.findByPk(decoded.id);
    const rememberMe = Boolean(decoded.remember);

    if (!user || !user.is_active) {
      clearRefreshCookie(res);
      return res.status(401).json(AUTH_SESSION_INVALID_RESPONSE);
    }

    const tokens = generateTokens(user, { rememberMe });

    applyRefreshCookie(res, tokens.refreshToken, rememberMe);
    res.json(buildAuthSuccessResponse(user, tokens.accessToken, rememberMe, 'Session refreshed'));
  } catch {
    clearRefreshCookie(res);
    res.status(401).json(AUTH_SESSION_INVALID_RESPONSE);
  }
};

exports.logout = async (_req, res, _next) => {
  clearRefreshCookie(res);
  res.json(AUTH_LOGOUT_SUCCESS_RESPONSE);
};

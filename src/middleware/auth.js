const jwt = require('jsonwebtoken');
const config = require('../config/env');
const { User } = require('../models');

const AUTH_TOKEN_MISSING_RESPONSE = Object.freeze({
  error: 'Authentication required.',
  code: 'AUTH_TOKEN_MISSING',
});

const AUTH_TOKEN_INVALID_RESPONSE = Object.freeze({
  error: 'Authentication required.',
  code: 'AUTH_TOKEN_INVALID',
});

const AUTH_ADMIN_REQUIRED_RESPONSE = Object.freeze({
  error: 'Admin access required.',
  code: 'AUTH_ADMIN_REQUIRED',
});

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json(AUTH_TOKEN_MISSING_RESPONSE);
  }

  let decoded;
  try {
    decoded = jwt.verify(token, config.jwtSecret);
  } catch {
    return res.status(403).json(AUTH_TOKEN_INVALID_RESPONSE);
  }

  try {
    const user = await User.findByPk(decoded.id, {
      attributes: ['id', 'is_active'],
    });

    if (!user || !user.is_active) {
      return res.status(403).json(AUTH_TOKEN_INVALID_RESPONSE);
    }

    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.user?.id, {
      attributes: ['id', 'role', 'is_active'],
    });

    if (!user || !user.is_active || user.role !== 'admin') {
      return res.status(403).json(AUTH_ADMIN_REQUIRED_RESPONSE);
    }

    req.adminUser = user;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  verifyToken,
  requireAdmin,
};

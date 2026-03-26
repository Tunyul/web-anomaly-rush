const jwt = require('jsonwebtoken');
const config = require('../config/env');

const AUTH_TOKEN_MISSING_RESPONSE = Object.freeze({
  error: 'Authentication required.',
  code: 'AUTH_TOKEN_MISSING',
});

const AUTH_TOKEN_INVALID_RESPONSE = Object.freeze({
  error: 'Authentication required.',
  code: 'AUTH_TOKEN_INVALID',
});

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json(AUTH_TOKEN_MISSING_RESPONSE);
  }

  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    req.user = decoded;
    next();
  } catch (_error) { // eslint-disable-line no-unused-vars
    return res.status(403).json(AUTH_TOKEN_INVALID_RESPONSE);
  }
};

module.exports = {
  verifyToken,
};

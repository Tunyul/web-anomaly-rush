const jwt = require('jsonwebtoken');
const crypto = require('node:crypto');
const config = require('../config/env');

const generateTokens = (user, options = {}) => {
  const remember = Boolean(options.rememberMe);
  const sessionId = crypto.randomUUID();

  // Access Token
  const accessToken = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiration || '1h', jwtid: sessionId },
  );

  // Refresh Token (Simplified for now, can be expanded)
  const refreshDuration = remember ? config.jwtRefreshExpiration || '7d' : '24h';

  const refreshToken = jwt.sign(
    { id: user.id, remember },
    config.jwtRefreshSecret || config.jwtSecret,
    {
      expiresIn: refreshDuration,
      jwtid: sessionId,
    },
  );

  return { accessToken, refreshToken };
};

const verifyRefreshToken = (refreshToken) =>
  jwt.verify(refreshToken, config.jwtRefreshSecret || config.jwtSecret);

module.exports = {
  generateTokens,
  verifyRefreshToken,
};

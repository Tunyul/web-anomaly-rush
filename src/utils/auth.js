const jwt = require('jsonwebtoken');
const config = require('../config/env');

const generateTokens = (user, { rememberMe = false } = {}) => {
  const accessToken = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    config.auth.jwtSecret,
    { expiresIn: config.auth.accessTokenExpiry },
  );

  const refreshToken = jwt.sign(
    { id: user.id, remember: rememberMe },
    config.auth.refreshTokenSecret,
    { expiresIn: config.auth.refreshTokenExpiry },
  );

  return { accessToken, refreshToken };
};

const verifyRefreshToken = (token) => {
  return jwt.verify(token, config.auth.refreshTokenSecret);
};

module.exports = {
  generateTokens,
  verifyRefreshToken,
};

const jwt = require('jsonwebtoken');
const config = require('../config/env');

const generateTokens = (user, options = {}) => {
  const remember = Boolean(options.rememberMe);

  // Access Token
  const accessToken = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiration || '1h' },
  );

  // Refresh Token (Simplified for now, can be expanded)
  const refreshToken = jwt.sign(
    { id: user.id, remember },
    config.jwtRefreshSecret || config.jwtSecret,
    {
      expiresIn: config.jwtRefreshExpiration || '7d',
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

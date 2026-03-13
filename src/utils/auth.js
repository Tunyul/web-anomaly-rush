const jwt = require('jsonwebtoken');
const config = require('../config/env');

const generateTokens = (user) => {
  // Access Token
  const accessToken = jwt.sign(
    { id: user.id, username: user.username, role: user.role },
    config.jwtSecret,
    { expiresIn: config.jwtExpiration || '1h' }
  );

  // Refresh Token (Simplified for now, can be expanded)
  // Assuming we might want a different secret for refresh tokens in the future
  const refreshToken = jwt.sign(
    { id: user.id },
    config.jwtSecret, // Ideally different secret
    { expiresIn: '7d' }
  );

  return { accessToken, refreshToken };
};

module.exports = {
  generateTokens,
};

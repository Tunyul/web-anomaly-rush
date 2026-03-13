const dotenv = require('dotenv');
const path = require('path');

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 3000,
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key',
  jwtExpiration: process.env.JWT_EXPIRATION || '1h',
  db: {
    storage: process.env.DB_STORAGE || path.join(__dirname, '../../database.sqlite'),
  },
  airwalletSecret: process.env.AIRWALLET_SECRET_KEY,
  logs: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

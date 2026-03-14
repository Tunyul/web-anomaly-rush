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
  appBaseUrl: process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`,
  airwallex: {
    enabled: process.env.AIRWALLEX_ENABLED !== 'false',
    clientId: process.env.AIRWALLEX_CLIENT_ID || '',
    apiKey: process.env.AIRWALLEX_API_KEY || '',
    webhookSecret:
      process.env.AIRWALLEX_WEBHOOK_SECRET ||
      process.env.AIRWALLET_SECRET_KEY ||
      '',
    apiVersion: process.env.AIRWALLEX_API_VERSION || '',
    baseUrl:
      process.env.AIRWALLEX_BASE_URL ||
      (process.env.AIRWALLEX_MODE === 'prod'
        ? 'https://api.airwallex.com'
        : 'https://api-demo.airwallex.com'),
    returnUrl: process.env.AIRWALLEX_RETURN_URL || `${process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`}/topup.html`,
    mockMode:
      process.env.AIRWALLEX_MOCK_MODE != null
        ? process.env.AIRWALLEX_MOCK_MODE !== 'false'
        : (process.env.NODE_ENV || 'development') !== 'production',
  },
  logs: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

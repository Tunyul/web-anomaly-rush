const dotenv = require('dotenv');
const path = require('path');
const packageJson = require('../../package.json');

// Load environment variables from .env file
dotenv.config({ path: path.join(__dirname, '../../.env') });

const env = process.env.NODE_ENV || 'development';
const defaultPort = Number(process.env.PORT || 3000);
const defaultSqliteStorage =
  process.env.DB_STORAGE || path.join(__dirname, '../../database.sqlite');

const parseBoolean = (value, fallback = false) => {
  if (value == null || value === '') {
    return fallback;
  }

  return !['false', '0', 'no', 'off'].includes(String(value).trim().toLowerCase());
};

const parseList = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

const parseKeyValuePairs = (value) =>
  String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce((pairs, item) => {
      const [rawKey, ...rest] = item.split('=');
      const key = String(rawKey || '').trim();

      if (!key) {
        return pairs;
      }

      pairs[key] = rest.join('=').trim();
      return pairs;
    }, {});

const parseProbability = (value, fallback = 0) => {
  if (value == null || value === '') {
    return fallback;
  }

  const parsed = Number.parseFloat(String(value).trim());

  if (!Number.isFinite(parsed)) {
    return fallback;
  }

  return Math.min(1, Math.max(0, parsed));
};

const parseDurationToMs = (value, fallback = 0) => {
  const normalized = String(value || '')
    .trim()
    .toLowerCase();

  if (!normalized) {
    return fallback;
  }

  if (/^\d+$/.test(normalized)) {
    return Number(normalized);
  }

  const match = normalized.match(/^(\d+)(ms|s|m|h|d|w)$/);

  if (!match) {
    return fallback;
  }

  const amount = Number(match[1]);
  const unit = match[2];
  const multipliers = {
    ms: 1,
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000,
    w: 7 * 24 * 60 * 60 * 1000,
  };

  return amount * multipliers[unit];
};

const normalizeDialect = (value) => {
  const normalized = String(value || '')
    .trim()
    .toLowerCase();

  if (!normalized) {
    return '';
  }

  if (normalized === 'postgresql') {
    return 'postgres';
  }

  return normalized;
};

const inferDbDialect = () => {
  const explicitDialect = normalizeDialect(process.env.DB_DIALECT);

  if (explicitDialect) {
    return explicitDialect;
  }

  if (process.env.DATABASE_URL) {
    try {
      return normalizeDialect(new URL(process.env.DATABASE_URL).protocol.replace(':', ''));
    } catch {
      return 'postgres';
    }
  }

  return 'sqlite';
};

const isWeakSecret = (value) => {
  const secret = String(value || '').trim();
  const blockedValues = new Set([
    '',
    'your-secret-key',
    'replace_with_secure_random_string_at_least_32_chars',
    'replace_with_another_secure_random_string',
  ]);

  return blockedValues.has(secret) || secret.length < 32;
};

const config = {
  env,
  port: defaultPort,
  jwtSecret: process.env.JWT_SECRET || '',
  jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || '',
  jwtExpiration: process.env.JWT_ACCESS_EXPIRY || process.env.JWT_EXPIRATION || '1h',
  jwtRefreshExpiration: process.env.JWT_REFRESH_EXPIRY || '7d',
  auth: {
    jwtSecret: process.env.JWT_SECRET || '',
    refreshTokenSecret: process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET || '',
    accessTokenExpiry: process.env.JWT_ACCESS_EXPIRY || process.env.JWT_EXPIRATION || '1h',
    refreshTokenExpiry: process.env.JWT_REFRESH_EXPIRY || '7d',
    refreshCookieName: process.env.AUTH_REFRESH_COOKIE_NAME || 'war_refresh',
    refreshCookiePath: process.env.AUTH_REFRESH_COOKIE_PATH || '/api/v1/auth',
    refreshCookieSameSite: process.env.AUTH_REFRESH_COOKIE_SAMESITE || 'lax',
    refreshCookieSecure:
      process.env.AUTH_REFRESH_COOKIE_SECURE != null
        ? parseBoolean(process.env.AUTH_REFRESH_COOKIE_SECURE, false)
        : env === 'production',
    refreshCookieMaxAgeMs: parseDurationToMs(
      process.env.JWT_REFRESH_EXPIRY || '7d',
      7 * 24 * 60 * 60 * 1000,
    ),
  },
  cors: {
    origins: parseList(process.env.CORS_ORIGINS),
  },
  db: {
    dialect: inferDbDialect(),
    url: process.env.DATABASE_URL || '',
    storage: defaultSqliteStorage,
    host: process.env.DB_HOST || '',
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
    database: process.env.DB_NAME || '',
    username: process.env.DB_USER || '',
    password: process.env.DB_PASSWORD || '',
    ssl: parseBoolean(process.env.DB_SSL, false),
    sslRejectUnauthorized: parseBoolean(process.env.DB_SSL_REJECT_UNAUTHORIZED, true),
  },
  appBaseUrl: process.env.APP_BASE_URL || `http://localhost:${defaultPort}`,
  airwallex: {
    enabled: process.env.AIRWALLEX_ENABLED !== 'false',
    clientId: process.env.AIRWALLEX_CLIENT_ID || '',
    apiKey: process.env.AIRWALLEX_API_KEY || '',
    webhookSecret: process.env.AIRWALLEX_WEBHOOK_SECRET || process.env.AIRWALLET_SECRET_KEY || '',
    apiVersion: process.env.AIRWALLEX_API_VERSION || '',
    baseUrl:
      process.env.AIRWALLEX_BASE_URL ||
      (process.env.AIRWALLEX_MODE === 'prod'
        ? 'https://api.airwallex.com'
        : 'https://api-demo.airwallex.com'),
    returnUrl:
      process.env.AIRWALLEX_RETURN_URL ||
      `${process.env.APP_BASE_URL || `http://localhost:${process.env.PORT || 3000}`}/topup`,
    mockMode:
      process.env.AIRWALLEX_MOCK_MODE != null
        ? process.env.AIRWALLEX_MOCK_MODE !== 'false'
        : env !== 'production',
  },
  logs: {
    level: process.env.LOG_LEVEL || 'info',
  },
  sentry: {
    dsn: process.env.SENTRY_DSN || '',
    enabled:
      process.env.SENTRY_ENABLED != null
        ? parseBoolean(process.env.SENTRY_ENABLED, false)
        : Boolean(process.env.SENTRY_DSN),
    environment: process.env.SENTRY_ENVIRONMENT || env,
    release: process.env.SENTRY_RELEASE || `web-anomaly-rush@${packageJson.version}`,
    sampleRate: parseProbability(process.env.SENTRY_SAMPLE_RATE, 1),
    tracesSampleRate: parseProbability(process.env.SENTRY_TRACES_SAMPLE_RATE, 0),
    shutdownTimeoutMs: parseDurationToMs(process.env.SENTRY_SHUTDOWN_TIMEOUT || '2s', 2000),
    debug: parseBoolean(process.env.SENTRY_DEBUG, false),
  },
  redis: {
    enabled:
      process.env.REDIS_ENABLED != null
        ? parseBoolean(process.env.REDIS_ENABLED, false)
        : Boolean(process.env.REDIS_URL),
    url: process.env.REDIS_URL || '',
    keyPrefix: process.env.REDIS_KEY_PREFIX || 'war:rl:',
  },
  otel: {
    enabled: parseBoolean(process.env.OTEL_ENABLED, false),
    serviceName: process.env.OTEL_SERVICE_NAME || 'web-anomaly-rush',
    exporterUrl: process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT || '',
    exporterHeaders: parseKeyValuePairs(process.env.OTEL_EXPORTER_OTLP_HEADERS),
    tracesSampleRatio: parseProbability(process.env.OTEL_TRACES_SAMPLE_RATIO, 1),
  },
  supportEmail: process.env.SUPPORT_EMAIL || '',
  supportHours: process.env.SUPPORT_HOURS || '',
};

if (config.env === 'production') {
  if (isWeakSecret(config.jwtSecret)) {
    throw new Error('JWT_SECRET must be set to a secure value in production.');
  }

  if (isWeakSecret(config.jwtRefreshSecret)) {
    throw new Error('JWT_REFRESH_SECRET must be set to a secure value in production.');
  }

  if (!['sqlite', 'postgres', 'mysql'].includes(config.db.dialect)) {
    throw new Error(`Unsupported DB_DIALECT "${config.db.dialect}" in production.`);
  }

  if (config.db.dialect !== 'postgres') {
    throw new Error('Production deployments must use PostgreSQL.');
  }
}

module.exports = config;

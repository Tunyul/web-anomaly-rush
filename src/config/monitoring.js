const { URL } = require('node:url');
const Sentry = require('@sentry/node');
const config = require('./env');

const REDACTED_LABEL = '[Redacted]';
const MAX_REDACTION_DEPTH = 6;
const SENSITIVE_KEY_PATTERN =
  /(pass(word)?|token|secret|cookie|authorization|api[-_]?key|client[-_]?id)/i;
const SENSITIVE_HEADERS = new Set([
  'authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'x-forwarded-for',
  'x-real-ip',
]);

let monitoringInitialized = false;

const parsePathname = (value) => {
  if (!value) {
    return '';
  }

  try {
    return new URL(String(value), config.appBaseUrl).pathname;
  } catch {
    return String(value).split('?')[0].trim();
  }
};

const inferMonitoringArea = (value = '') => {
  const pathname = parsePathname(value);

  if (!pathname || pathname === '/') {
    return 'landing';
  }

  if (pathname === '/health') {
    return 'health';
  }

  if (pathname.startsWith('/api/v1/auth')) {
    return 'auth';
  }

  if (pathname.startsWith('/api/v1/topup/webhook')) {
    return 'webhook';
  }

  if (pathname.startsWith('/api/v1/topup')) {
    return 'topup';
  }

  if (pathname.startsWith('/api/v1/users/game-uid')) {
    return 'uid';
  }

  if (pathname.startsWith('/api/v1/users')) {
    return 'users';
  }

  if (pathname.startsWith('/api/v1/products')) {
    return 'products';
  }

  if (pathname.startsWith('/api-docs')) {
    return 'api_docs';
  }

  if (pathname.startsWith('/api/')) {
    return 'api';
  }

  if (pathname.startsWith('/dashboard')) {
    return 'dashboard';
  }

  if (pathname.startsWith('/topup')) {
    return 'topup_page';
  }

  if (pathname.startsWith('/login')) {
    return 'login_page';
  }

  return 'public';
};

const isSensitiveKey = (key) => SENSITIVE_KEY_PATTERN.test(String(key || ''));

const redactSensitiveValue = (value, depth = 0) => {
  if (depth >= MAX_REDACTION_DEPTH) {
    return '[Truncated]';
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactSensitiveValue(item, depth + 1));
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, nestedValue]) => [
        key,
        isSensitiveKey(key) ? REDACTED_LABEL : redactSensitiveValue(nestedValue, depth + 1),
      ]),
    );
  }

  return value;
};

const sanitizeHeaders = (headers = {}) =>
  Object.fromEntries(
    Object.entries(headers).map(([key, value]) => [
      key,
      SENSITIVE_HEADERS.has(String(key).toLowerCase()) ? REDACTED_LABEL : value,
    ]),
  );

const extractRequestId = (headers = {}) => {
  const requestIdEntry = Object.entries(headers).find(
    ([key]) => String(key).toLowerCase() === 'x-request-id',
  );

  return typeof requestIdEntry?.[1] === 'string' ? requestIdEntry[1] : '';
};

const sanitizeMonitoringEvent = (event) => {
  const nextEvent = {
    ...event,
    tags: {
      ...(event.tags || {}),
    },
  };

  const request = event.request
    ? {
        ...event.request,
      }
    : null;

  nextEvent.tags.route_area = inferMonitoringArea(request?.url || event.transaction || '');

  if (request) {
    if (request.headers) {
      request.headers = sanitizeHeaders(request.headers);
    }

    if (request.data !== undefined) {
      request.data = redactSensitiveValue(request.data);
    }

    if (request.cookies) {
      request.cookies = REDACTED_LABEL;
    }

    const requestId = extractRequestId(request.headers);
    if (requestId) {
      nextEvent.tags.request_id = requestId;
    }

    nextEvent.request = request;
  }

  if (event.user) {
    nextEvent.user = {
      ...event.user,
    };

    if (nextEvent.user.email) {
      nextEvent.user.email = REDACTED_LABEL;
    }

    if (nextEvent.user.ip_address) {
      nextEvent.user.ip_address = REDACTED_LABEL;
    }
  }

  if (event.extra) {
    nextEvent.extra = redactSensitiveValue(event.extra);
  }

  return nextEvent;
};

const shouldHandleMonitoringError = (error) => {
  const statusCode = Number(
    error?.status || error?.statusCode || error?.status_code || error?.output?.statusCode || 500,
  );

  return statusCode >= 500;
};

const initMonitoring = () => {
  if (monitoringInitialized || !config.sentry.enabled) {
    monitoringInitialized = true;
    return;
  }

  const options = {
    dsn: config.sentry.dsn,
    enabled: config.sentry.enabled,
    environment: config.sentry.environment,
    release: config.sentry.release,
    sampleRate: config.sentry.sampleRate,
    sendDefaultPii: false,
    beforeSend: sanitizeMonitoringEvent,
    debug: config.sentry.debug,
  };

  if (config.sentry.tracesSampleRate > 0) {
    options.tracesSampleRate = config.sentry.tracesSampleRate;
    options.integrations = [Sentry.expressIntegration()];
  }

  Sentry.init(options);
  monitoringInitialized = true;
};

const setupMonitoringErrorHandler = (app) => {
  if (!config.sentry.enabled) {
    return;
  }

  Sentry.setupExpressErrorHandler(app, {
    shouldHandleError: shouldHandleMonitoringError,
  });
};

const flushMonitoring = async (timeout = config.sentry.shutdownTimeoutMs) => {
  if (!config.sentry.enabled || !Sentry.isEnabled()) {
    return true;
  }

  return Sentry.flush(timeout);
};

const isMonitoringEnabled = () => config.sentry.enabled;

module.exports = {
  REDACTED_LABEL,
  flushMonitoring,
  inferMonitoringArea,
  initMonitoring,
  isMonitoringEnabled,
  sanitizeMonitoringEvent,
  setupMonitoringErrorHandler,
  shouldHandleMonitoringError,
};

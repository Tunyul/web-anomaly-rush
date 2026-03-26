const winston = require('winston');
const fs = require('node:fs');
const path = require('path');
const { getRequestId } = require('../utils/requestContext');

const attachRequestIdFormat = winston.format((info) => {
  const requestId = getRequestId();

  if (requestId && !info.requestId) {
    info.requestId = requestId;
  }

  return info;
});

const logFormat = winston.format.printf(
  ({ level, message, timestamp, stack, requestId, ...meta }) => {
    const requestLabel = requestId ? ` [requestId:${requestId}]` : '';
    const metaEntries = Object.entries(meta).filter(([, value]) => value !== undefined);
    const metaLabel = metaEntries.length
      ? ` ${JSON.stringify(Object.fromEntries(metaEntries))}`
      : '';

    return `${timestamp} [${level}]${requestLabel}: ${stack || message}${metaLabel}`;
  },
);

const logsDir = path.join(__dirname, '../../logs');
fs.mkdirSync(logsDir, { recursive: true });

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    attachRequestIdFormat(),
    winston.format.json(),
  ),
  defaultMeta: { service: 'web-anomaly-rush' },
  transports: [
    new winston.transports.File({ filename: path.join(logsDir, 'error.log'), level: 'error' }),
    new winston.transports.File({ filename: path.join(logsDir, 'combined.log') }),
  ],
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        winston.format.errors({ stack: true }),
        winston.format.splat(),
        attachRequestIdFormat(),
        winston.format.colorize(),
        logFormat,
      ),
    }),
  );
}

module.exports = logger;

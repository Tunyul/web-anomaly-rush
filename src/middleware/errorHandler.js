const path = require('path');
const logger = require('../config/logger');
const publicDir = path.join(__dirname, '../..', 'public');

const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500 ? 'Unexpected server error.' : err.message || 'Request failed.';
  const logLevel = statusCode >= 500 ? 'error' : 'warn';

  logger.log(logLevel, 'Request failed', {
    requestId: req.requestId,
    method: req.method,
    path: req.originalUrl,
    statusCode,
    code: err.code,
    errorMessage: err.message,
    stack: err.stack,
  });

  const payload = {
    success: false,
    error: message,
  };

  if (err.code && statusCode < 500) {
    payload.code = err.code;
  }

  if (req.path.startsWith('/api/')) {
    return res.status(statusCode).json(payload);
  }

  if (statusCode >= 500) {
    return res.status(statusCode).sendFile(path.join(publicDir, '500.html'));
  }

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;

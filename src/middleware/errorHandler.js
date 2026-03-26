const logger = require('../config/logger');

const errorHandler = (err, req, res, _next) => {
  logger.error(err);

  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500
    ? 'Unexpected server error.'
    : (err.message || 'Request failed.');

  const payload = {
    success: false,
    error: message,
  };

  if (err.code) {
    payload.code = err.code;
  }

  res.status(statusCode).json(payload);
};

module.exports = errorHandler;

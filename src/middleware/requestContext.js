const crypto = require('node:crypto');
const { runWithRequestContext } = require('../utils/requestContext');

const REQUEST_ID_HEADER = 'x-request-id';
const MAX_REQUEST_ID_LENGTH = 128;
const REQUEST_ID_PATTERN = /^[A-Za-z0-9._-]+$/;

const normalizeRequestId = (value) => {
  if (typeof value !== 'string') {
    return '';
  }

  const trimmed = value.trim();

  if (!trimmed || trimmed.length > MAX_REQUEST_ID_LENGTH) {
    return '';
  }

  return REQUEST_ID_PATTERN.test(trimmed) ? trimmed : '';
};

const attachErrorRequestId = (body, requestId) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return body;
  }

  if (Object.prototype.hasOwnProperty.call(body, 'requestId')) {
    return body;
  }

  return {
    ...body,
    requestId,
  };
};

const attachRequestContext = (req, res, next) => {
  const requestId = normalizeRequestId(req.get(REQUEST_ID_HEADER)) || crypto.randomUUID();

  req.requestId = requestId;
  res.locals.requestId = requestId;
  res.setHeader('X-Request-Id', requestId);

  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode >= 400) {
      return originalJson(attachErrorRequestId(body, requestId));
    }

    return originalJson(body);
  };

  runWithRequestContext({ requestId }, () => next());
};

module.exports = {
  REQUEST_ID_HEADER,
  attachRequestContext,
  normalizeRequestId,
};

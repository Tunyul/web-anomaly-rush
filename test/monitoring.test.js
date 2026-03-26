const { test } = require('node:test');
const assert = require('node:assert/strict');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';

const {
  REDACTED_LABEL,
  inferMonitoringArea,
  sanitizeMonitoringEvent,
  shouldHandleMonitoringError,
} = require('../src/config/monitoring');

test('inferMonitoringArea groups sensitive routes consistently', () => {
  assert.equal(inferMonitoringArea('/api/v1/auth/login'), 'auth');
  assert.equal(inferMonitoringArea('/api/v1/topup/webhook'), 'webhook');
  assert.equal(inferMonitoringArea('/api/v1/users/game-uid/verify'), 'uid');
  assert.equal(inferMonitoringArea('/topup'), 'topup_page');
  assert.equal(inferMonitoringArea('/'), 'landing');
});

test('sanitizeMonitoringEvent redacts sensitive fields and adds stable tags', () => {
  const event = {
    request: {
      url: 'http://localhost:3000/api/v1/auth/login',
      headers: {
        authorization: 'Bearer secret-token',
        cookie: 'war_refresh=secret-cookie',
        'x-request-id': 'req_support_123',
      },
      data: {
        password: 'super-secret',
        profile: {
          refreshToken: 'abc123',
          nickname: 'tayo',
        },
      },
    },
    user: {
      id: '1',
      email: 'secret@example.com',
      ip_address: '127.0.0.1',
    },
    extra: {
      apiKey: 'sensitive',
      ok: true,
    },
  };

  const sanitized = sanitizeMonitoringEvent(event);

  assert.equal(sanitized.tags.route_area, 'auth');
  assert.equal(sanitized.tags.request_id, 'req_support_123');
  assert.equal(sanitized.request.headers.authorization, REDACTED_LABEL);
  assert.equal(sanitized.request.headers.cookie, REDACTED_LABEL);
  assert.equal(sanitized.request.data.password, REDACTED_LABEL);
  assert.equal(sanitized.request.data.profile.refreshToken, REDACTED_LABEL);
  assert.equal(sanitized.request.data.profile.nickname, 'tayo');
  assert.equal(sanitized.user.email, REDACTED_LABEL);
  assert.equal(sanitized.user.ip_address, REDACTED_LABEL);
  assert.equal(sanitized.extra.apiKey, REDACTED_LABEL);
  assert.equal(sanitized.extra.ok, true);
});

test('shouldHandleMonitoringError only captures 5xx-class errors', () => {
  assert.equal(shouldHandleMonitoringError({ statusCode: 400 }), false);
  assert.equal(shouldHandleMonitoringError({ status: 503 }), true);
  assert.equal(shouldHandleMonitoringError(new Error('boom')), true);
});

const { test } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.JWT_EXPIRATION = '1h';
process.env.LOG_LEVEL = 'error';

const app = require('../src/app');

test('GET /health returns service health payload', async () => {
  const response = await request(app).get('/health');

  assert.equal(response.status, 200);
  assert.equal(response.body.status, 'ok');
});

test('GET /api/v1/users/wallet without bearer token returns 401', async () => {
  const response = await request(app).get('/api/v1/users/wallet');

  assert.equal(response.status, 401);
  assert.equal(response.body.code, 'AUTH_TOKEN_MISSING');
});

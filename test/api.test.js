const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'web-anomaly-rush-'));

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-jwt-secret';
process.env.JWT_EXPIRATION = '1h';
process.env.AIRWALLEX_WEBHOOK_SECRET = 'test-airwallex-secret';
process.env.AIRWALLEX_MOCK_MODE = 'true';
process.env.DB_STORAGE = path.join(tempDir, 'database.sqlite');
process.env.LOG_LEVEL = 'error';

const app = require('../src/app');
const config = require('../src/config/env');
const {
  sequelize,
  Wallet,
  AuditLog,
  TopupTransaction,
  GrantLedger,
} = require('../src/models');

let server;
let baseUrl;
let sequence = 0;

const nextIdentity = () => {
  sequence += 1;
  return {
    email: `tester${sequence}@example.com`,
    username: `tester_${sequence}`,
    password: 'password123',
  };
};

const signPayload = (payload) =>
  crypto
    .createHmac('sha256', process.env.AIRWALLEX_WEBHOOK_SECRET)
    .update(JSON.stringify(payload))
    .digest('hex');

const request = async (pathname, options = {}) => {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method: options.method || 'GET',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const raw = await response.text();

  return {
    response,
    body: raw ? JSON.parse(raw) : null,
  };
};

const registerUser = async () => {
  const identity = nextIdentity();
  const registerResult = await request('/api/v1/auth/register', {
    method: 'POST',
    body: identity,
  });

  assert.equal(registerResult.response.status, 201);

  return {
    ...identity,
    user: registerResult.body.user,
    token: registerResult.body.accessToken,
  };
};

before(async () => {
  await sequelize.sync({ force: true });

  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });

  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve) => server.close(resolve));
  await sequelize.close();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test('register creates wallet and audit log, login accepts username and email', async () => {
  const identity = nextIdentity();

  const registerResult = await request('/api/v1/auth/register', {
    method: 'POST',
    body: identity,
  });

  assert.equal(registerResult.response.status, 201);
  assert.ok(registerResult.body.accessToken);
  assert.equal(registerResult.body.user.username, identity.username);

  const wallet = await Wallet.findOne({ where: { user_id: registerResult.body.user.id } });
  const auditLog = await AuditLog.findOne({
    where: { user_id: registerResult.body.user.id, action: 'REGISTER' },
  });

  assert.ok(wallet);
  assert.equal(Number(wallet.balance), 0);
  assert.ok(auditLog);

  const loginByUsername = await request('/api/v1/auth/login', {
    method: 'POST',
    body: {
      identifier: identity.username,
      password: identity.password,
    },
  });

  assert.equal(loginByUsername.response.status, 200);
  assert.equal(loginByUsername.body.user.username, identity.username);

  const loginByEmail = await request('/api/v1/auth/login', {
    method: 'POST',
    body: {
      identifier: identity.email,
      password: identity.password,
    },
  });

  assert.equal(loginByEmail.response.status, 200);
  assert.equal(loginByEmail.body.user.username, identity.username);
});

test('create-order rejects invalid products and leaves wallet unchanged while order is pending', async () => {
  const registered = await registerUser();

  const walletBefore = await Wallet.findOne({ where: { user_id: registered.user.id } });

  const invalidOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      product_id: 'unknown_product',
      payment_method: 'card',
    },
  });

  assert.equal(invalidOrder.response.status, 400);

  const validOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      product_id: 'gem_100',
      payment_method: 'card',
    },
  });

  assert.equal(validOrder.response.status, 201);
  assert.equal(validOrder.body.status, 'pending');
  assert.equal(validOrder.body.currency, 'IDR');

  const walletAfter = await Wallet.findOne({ where: { user_id: registered.user.id } });
  const transaction = await TopupTransaction.findOne({
    where: { order_id: validOrder.body.order_id },
  });

  assert.equal(Number(walletBefore.balance), Number(walletAfter.balance));
  assert.equal(walletBefore.gems, walletAfter.gems);
  assert.equal(transaction.status, 'pending');
});

test('webhook requires a valid signature, settles only once, and user transactions return real data', async () => {
  const registered = await registerUser();

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      product_id: 'gem_550',
      payment_method: 'google_pay',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const invalidWebhook = await request('/api/v1/topup/webhook', {
    method: 'POST',
    headers: {
      'x-airwallex-signature': 'invalid',
    },
    body: {
      reference_id: orderResult.body.order_id,
      status: 'SUCCESS',
      amount: orderResult.body.amount,
      transaction_id: 'invalid-ref',
    },
  });

  assert.equal(invalidWebhook.response.status, 403);

  const webhookPayload = {
    reference_id: orderResult.body.order_id,
    status: 'SUCCESS',
    amount: orderResult.body.amount,
    transaction_id: 'gw-ref-1',
  };

  const validWebhook = await request('/api/v1/topup/webhook', {
    method: 'POST',
    headers: {
      'x-airwallex-signature': signPayload(webhookPayload),
    },
    body: webhookPayload,
  });

  assert.equal(validWebhook.response.status, 200);
  assert.equal(validWebhook.body.state, 'success');

  const duplicateWebhook = await request('/api/v1/topup/webhook', {
    method: 'POST',
    headers: {
      'x-airwallex-signature': signPayload(webhookPayload),
    },
    body: webhookPayload,
  });

  assert.equal(duplicateWebhook.response.status, 200);
  assert.equal(duplicateWebhook.body.state, 'already_processed');

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  const ledgerEntries = await GrantLedger.findAll();
  const transaction = await TopupTransaction.findOne({
    where: { order_id: orderResult.body.order_id },
  });

  assert.equal(wallet.gems, 550);
  assert.equal(ledgerEntries.length, 1);
  assert.equal(transaction.status, 'success');

  const transactionsResponse = await request('/api/v1/users/transactions', {
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
  });

  assert.equal(transactionsResponse.response.status, 200);
  assert.equal(transactionsResponse.body.length, 1);
  assert.equal(transactionsResponse.body[0].status, 'success');
  assert.equal(transactionsResponse.body[0].granted_amount, 550);
  assert.equal(transactionsResponse.body[0].payment_method, 'google_pay');
});

test('dev simulator is disabled outside development and uses the same settlement flow in development', async () => {
  const registered = await registerUser();

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      product_id: 'gem_1200',
      payment_method: 'bank_transfer',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const originalEnv = config.env;
  config.env = 'production';

  const blockedSimulation = await request('/api/v1/topup/dev/simulate-success', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      order_id: orderResult.body.order_id,
    },
  });

  assert.equal(blockedSimulation.response.status, 404);

  config.env = 'development';

  const simulated = await request('/api/v1/topup/dev/simulate-success', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${registered.token}`,
    },
    body: {
      order_id: orderResult.body.order_id,
    },
  });

  assert.equal(simulated.response.status, 200);
  assert.equal(simulated.body.status, 'success');

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  assert.equal(wallet.gems, 1200);

  config.env = originalEnv;
});

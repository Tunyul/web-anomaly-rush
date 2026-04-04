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
const { runMigrations } = require('../src/db/migrator');
const {
  sequelize,
  User,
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

const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});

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
  let body = null;

  if (raw) {
    try {
      body = JSON.parse(raw);
    } catch {
      body = null;
    }
  }

  return {
    response,
    body,
  };
};

const getSetCookies = (response) => {
  if (typeof response.headers.getSetCookie === 'function') {
    return response.headers.getSetCookie();
  }

  const single = response.headers.get('set-cookie');
  return single ? [single] : [];
};

const extractCookieHeader = (response, cookieName = config.auth.refreshCookieName) => {
  const targetCookie = getSetCookies(response).find((cookie) =>
    cookie.startsWith(`${cookieName}=`),
  );

  return targetCookie ? targetCookie.split(';')[0] : '';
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

const linkAndVerifyUid = async (registered, gameUid) => {
  const linkResult = await request('/api/v1/users/game-uid/link', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      game_uid: gameUid,
    },
  });

  assert.equal(linkResult.response.status, 200);
  assert.equal(linkResult.body.verified, false);
  assert.ok(linkResult.body.challenge.challenge_token);

  const verifyResult = await request('/api/v1/users/game-uid/verify', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      challenge_token: linkResult.body.challenge.challenge_token,
    },
  });

  assert.equal(verifyResult.response.status, 200);
  assert.equal(verifyResult.body.verified, true);

  return verifyResult.body;
};

const promoteToAdmin = async (registered) => {
  const user = await User.findByPk(registered.user.id);
  user.role = 'admin';
  await user.save({ fields: ['role'] });
};

before(async () => {
  await runMigrations();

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
  assert.equal(registerResult.body.refreshToken, undefined);
  assert.equal(registerResult.body.session.remembered, false);

  const registerCookie = extractCookieHeader(registerResult.response);
  assert.ok(registerCookie);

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
      rememberMe: true,
    },
  });

  assert.equal(loginByUsername.response.status, 200);
  assert.equal(loginByUsername.body.user.username, identity.username);
  assert.equal(loginByUsername.body.refreshToken, undefined);
  assert.equal(loginByUsername.body.session.remembered, true);

  const rememberedCookie = getSetCookies(loginByUsername.response).find((cookie) =>
    cookie.startsWith(`${config.auth.refreshCookieName}=`),
  );
  assert.ok(rememberedCookie);
  assert.match(rememberedCookie, /HttpOnly/i);
  assert.match(rememberedCookie, /Max-Age=/i);

  const loginByEmail = await request('/api/v1/auth/login', {
    method: 'POST',
    body: {
      identifier: identity.email,
      password: identity.password,
    },
  });

  assert.equal(loginByEmail.response.status, 200);
  assert.equal(loginByEmail.body.user.username, identity.username);
  assert.equal(loginByEmail.body.session.remembered, false);

  const sessionCookie = getSetCookies(loginByEmail.response).find((cookie) =>
    cookie.startsWith(`${config.auth.refreshCookieName}=`),
  );
  assert.ok(sessionCookie);
  assert.doesNotMatch(sessionCookie, /Max-Age=/i);

  const refreshResult = await request('/api/v1/auth/refresh', {
    method: 'POST',
    headers: {
      Cookie: extractCookieHeader(loginByUsername.response),
    },
  });

  assert.equal(refreshResult.response.status, 200);
  assert.ok(refreshResult.body.accessToken);
  assert.equal(refreshResult.body.user.username, identity.username);
  assert.equal(refreshResult.body.session.remembered, true);

  const invalidRefresh = await request('/api/v1/auth/refresh', {
    method: 'POST',
    headers: {
      Cookie: `${config.auth.refreshCookieName}=invalid-refresh-token`,
    },
  });

  assert.equal(invalidRefresh.response.status, 401);
  assert.equal(invalidRefresh.body.error, 'Authentication required.');
  assert.equal(invalidRefresh.body.code, 'AUTH_SESSION_INVALID');

  const logoutResult = await request('/api/v1/auth/logout', {
    method: 'POST',
    headers: {
      Cookie: extractCookieHeader(loginByUsername.response),
    },
  });

  assert.equal(logoutResult.response.status, 200);
  assert.equal(logoutResult.body.message, 'Logout successful');

  const clearedCookie = getSetCookies(logoutResult.response).find((cookie) =>
    cookie.startsWith(`${config.auth.refreshCookieName}=`),
  );
  assert.ok(clearedCookie);
  assert.match(clearedCookie, /Expires=/i);

  const loginWrongPassword = await request('/api/v1/auth/login', {
    method: 'POST',
    body: {
      identifier: identity.username,
      password: 'wrong-password',
    },
  });

  assert.equal(loginWrongPassword.response.status, 401);
  assert.equal(loginWrongPassword.body.error, 'Authentication failed.');
  assert.equal(loginWrongPassword.body.code, 'AUTH_INVALID_LOGIN');

  const loginUnknownUser = await request('/api/v1/auth/login', {
    method: 'POST',
    body: {
      identifier: 'missing-user@example.com',
      password: identity.password,
    },
  });

  assert.equal(loginUnknownUser.response.status, 401);
  assert.equal(loginUnknownUser.body.error, 'Authentication failed.');
  assert.equal(loginUnknownUser.body.code, 'AUTH_INVALID_LOGIN');
});

test('request id is echoed in headers and attached to error payloads', async () => {
  const customRequestId = 'support_case_26mar2026';

  const healthResult = await request('/health', {
    headers: {
      'X-Request-Id': customRequestId,
    },
  });

  assert.equal(healthResult.response.status, 200);
  assert.equal(healthResult.response.headers.get('x-request-id'), customRequestId);
  assert.equal(healthResult.body.requestId, undefined);

  const invalidLogin = await request('/api/v1/auth/login', {
    method: 'POST',
    headers: {
      'X-Request-Id': customRequestId,
    },
    body: {
      identifier: 'missing-user',
      password: 'wrong-password',
    },
  });

  assert.equal(invalidLogin.response.status, 401);
  assert.equal(invalidLogin.response.headers.get('x-request-id'), customRequestId);
  assert.equal(invalidLogin.body.requestId, customRequestId);
  assert.equal(invalidLogin.body.code, 'AUTH_INVALID_LOGIN');

  const missingRoute = await request('/api/v1/does-not-exist');
  const generatedRequestId = missingRoute.response.headers.get('x-request-id');

  assert.equal(missingRoute.response.status, 404);
  assert.ok(generatedRequestId);
  assert.equal(missingRoute.body.requestId, generatedRequestId);
});

test('readiness endpoint reports config, dependency, and migration status', async () => {
  const readinessResult = await request('/ready');
  const requestId = readinessResult.response.headers.get('x-request-id');

  assert.equal(readinessResult.response.status, 200);
  assert.ok(requestId);
  assert.equal(readinessResult.body.status, 'ready');
  assert.ok(readinessResult.body.timestamp);
  assert.equal(readinessResult.body.checks.config.status, 'ok');
  assert.equal(readinessResult.body.checks.database.status, 'ok');
  assert.equal(readinessResult.body.checks.migrations.status, 'ok');
  assert.deepEqual(readinessResult.body.checks.migrations.pending, []);
  assert.equal(readinessResult.body.checks.monitoring.status, 'skipped');
  assert.equal(readinessResult.body.checks.tracing.status, 'skipped');
  assert.equal(readinessResult.body.checks.rateLimitStore.status, 'ok');
  assert.equal(readinessResult.body.checks.rateLimitStore.mode, 'memory');
});

test('launch scope endpoint exposes phase 1 draft state and legal pages publish concrete draft content', async () => {
  const scopeResult = await request('/api/v1/public/launch-scope');

  assert.equal(scopeResult.response.status, 200);
  assert.equal(scopeResult.body.status, 'ok');
  assert.equal(scopeResult.body.launchScope.status, 'phase_1_draft_ready_for_owner_review');
  assert.equal(scopeResult.body.launchScope.ownerDecisionPending, true);
  assert.equal(scopeResult.body.launchScope.legalStatus, 'phase_1_draft_ready_for_owner_review');
  assert.equal(scopeResult.body.launchScope.primaryMarket, '');
  assert.deepEqual(scopeResult.body.launchScope.currencies, ['IDR']);
  assert.equal(scopeResult.body.launchScope.uidVerificationRequired, true);
  assert.equal(scopeResult.body.launchScope.guestCheckoutEnabled, false);
  assert.equal(scopeResult.body.launchScope.supportChannel, 'Contact pending publication');
  assert.equal(scopeResult.body.launchScope.supportHours, 'Hours published after owner approval');

  const pageChecks = {
    '/terms': [
      'Aturan singkat untuk akun, UID, checkout, dan bantuan.',
      'Payment, grant, dan review',
    ],
    '/privacy': [
      'Kami menyimpan data yang diperlukan untuk login, order, dan audit transaksi.',
      'Tujuan penggunaan data',
    ],
    '/refund': [
      'Refund tidak otomatis. Klaim diputuskan dari bukti dan hasil review.',
      'Bukti untuk proses review',
    ],
    '/help': [
      'Ikuti urutan ini: masuk akun, verifikasi UID, buat order, lalu cek dashboard.',
      'Kapan Anda perlu menghubungi kami?',
    ],
    '/support': [
      'Gunakan halaman ini untuk masalah order, pembayaran, grant, atau akses akun.',
      'Hal yang tidak dapat kami tangani',
    ],
  };

  for (const [pathname, snippets] of Object.entries(pageChecks)) {
    const response = await fetch(`${baseUrl}${pathname}`);
    const body = await response.text();

    assert.equal(response.status, 200);
    assert.match(body, /data-launch-/i);
    assert.match(body, /data-info-quick-nav/i);
    assert.match(body, /data-info-action-grid/i);
    assert.match(body, /data-info-decision-matrix/i);
    assert.match(body, /data-info-faq/i);

    for (const snippet of snippets) {
      assert.match(body, new RegExp(snippet.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    }
  }
});

test('game uid flow links, verifies, and rejects another users challenge token', async () => {
  const registeredA = await registerUser();
  const registeredB = await registerUser();

  const initialStatus = await request('/api/v1/users/game-uid', {
    headers: authHeaders(registeredA.token),
  });

  assert.equal(initialStatus.response.status, 200);
  assert.equal(initialStatus.body.linked, false);
  assert.equal(initialStatus.body.verified, false);

  const linkResultA = await request('/api/v1/users/game-uid/link', {
    method: 'POST',
    headers: authHeaders(registeredA.token),
    body: {
      game_uid: 'ar-test-1001',
    },
  });

  assert.equal(linkResultA.response.status, 200);
  assert.equal(linkResultA.body.game_uid, 'AR-TEST-1001');
  assert.equal(linkResultA.body.verified, false);
  assert.ok(linkResultA.body.challenge.challenge_token);

  const linkResultB = await request('/api/v1/users/game-uid/link', {
    method: 'POST',
    headers: authHeaders(registeredB.token),
    body: {
      game_uid: 'ar-test-2002',
    },
  });

  assert.equal(linkResultB.response.status, 200);

  const verifyByWrongUser = await request('/api/v1/users/game-uid/verify', {
    method: 'POST',
    headers: authHeaders(registeredB.token),
    body: {
      challenge_token: linkResultA.body.challenge.challenge_token,
    },
  });

  assert.equal(verifyByWrongUser.response.status, 403);

  const verifyByOwner = await request('/api/v1/users/game-uid/verify', {
    method: 'POST',
    headers: authHeaders(registeredA.token),
    body: {
      challenge_token: linkResultA.body.challenge.challenge_token,
    },
  });

  assert.equal(verifyByOwner.response.status, 200);
  assert.equal(verifyByOwner.body.verified, true);

  const finalStatus = await request('/api/v1/users/game-uid', {
    headers: authHeaders(registeredA.token),
  });

  assert.equal(finalStatus.response.status, 200);
  assert.equal(finalStatus.body.game_uid, 'AR-TEST-1001');
  assert.equal(finalStatus.body.verified, true);
  assert.equal(finalStatus.body.challenge, null);
});

test('user lookup and wallet endpoints return expected data and enforce auth', async () => {
  const registered = await registerUser();

  const checkByUsername = await request(`/api/v1/users/check/${registered.username}`);
  assert.equal(checkByUsername.response.status, 200);
  assert.equal(checkByUsername.body.valid, true);
  assert.equal(checkByUsername.body.username, registered.username);
  assert.equal(checkByUsername.body.id, registered.user.id);

  const checkById = await request(`/api/v1/users/check/${registered.user.id}`);
  assert.equal(checkById.response.status, 200);
  assert.equal(checkById.body.valid, true);
  assert.equal(checkById.body.username, registered.username);

  const checkMissing = await request('/api/v1/users/check/missing_user_404');
  assert.equal(checkMissing.response.status, 404);
  assert.equal(checkMissing.body.error, 'User not found');

  const walletNoToken = await request('/api/v1/users/wallet');
  assert.equal(walletNoToken.response.status, 401);
  assert.equal(walletNoToken.body.error, 'Authentication required.');
  assert.equal(walletNoToken.body.code, 'AUTH_TOKEN_MISSING');

  const walletInvalidToken = await request('/api/v1/users/wallet', {
    headers: authHeaders('invalid-token'),
  });
  assert.equal(walletInvalidToken.response.status, 403);
  assert.equal(walletInvalidToken.body.error, 'Authentication required.');
  assert.equal(walletInvalidToken.body.code, 'AUTH_TOKEN_INVALID');

  const wallet = await request('/api/v1/users/wallet', {
    headers: authHeaders(registered.token),
  });
  assert.equal(wallet.response.status, 200);
  assert.equal(Number(wallet.body.balance), 0);
  assert.equal(wallet.body.gems, 0);
  assert.equal(wallet.body.currency, 'IDR');
});

test('products endpoint exposes the live T03 catalog only', async () => {
  const productsResult = await request('/api/v1/products');

  assert.equal(productsResult.response.status, 200);
  assert.equal(productsResult.body.length, 2);
  assert.deepEqual(
    productsResult.body.map((product) => product.id),
    ['diamond_100', 'diamond_550'],
  );

  const fieldPack = productsResult.body.find((product) => product.id === 'diamond_550');
  assert.equal(fieldPack.live, true);
  assert.equal(fieldPack.roadmap, false);
  assert.equal(fieldPack.pricing.currency, 'IDR');
  assert.equal(fieldPack.grant.live_total_amount, 600);
  assert.equal(fieldPack.grant.first_purchase_total_amount, 1100);
  assert.equal(fieldPack.bonus_policy.publication_state, 'published_not_active');
  assert.equal(fieldPack.checkout_policy.order_enabled, true);
});

test('create-order requires a verified game uid and stores the target uid on new transactions', async () => {
  const registered = await registerUser();

  const walletBefore = await Wallet.findOne({ where: { user_id: registered.user.id } });

  const blockedOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'card',
    },
  });

  assert.equal(blockedOrder.response.status, 403);

  const verifiedStatus = await linkAndVerifyUid(registered, 'ar-order-3003');
  assert.equal(verifiedStatus.game_uid, 'AR-ORDER-3003');

  const invalidOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'unknown_product',
      payment_method: 'card',
    },
  });

  assert.equal(invalidOrder.response.status, 400);

  const unsupportedPaymentMethod = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'cash',
    },
  });

  assert.equal(unsupportedPaymentMethod.response.status, 400);

  const roadmapOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'portal_pass',
      payment_method: 'card',
    },
  });

  assert.equal(roadmapOrder.response.status, 409);

  const validOrder = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'card',
    },
  });

  assert.equal(validOrder.response.status, 201);
  assert.equal(validOrder.body.status, 'pending');
  assert.equal(validOrder.body.currency, 'IDR');
  assert.equal(validOrder.body.game_uid, 'AR-ORDER-3003');
  assert.equal(validOrder.body.product_id, 'diamond_100');
  assert.equal(validOrder.body.product_name, '100 Diamond Pack');
  assert.ok(validOrder.body.catalog_version);
  assert.equal(validOrder.body.grant.live_total_amount, 100);
  assert.equal(validOrder.body.bonus_policy.publication_state, 'published_not_active');

  const walletAfter = await Wallet.findOne({ where: { user_id: registered.user.id } });
  const transaction = await TopupTransaction.findOne({
    where: { order_id: validOrder.body.order_id },
  });
  const metadata = JSON.parse(transaction.metadata);

  assert.equal(Number(walletBefore.balance), Number(walletAfter.balance));
  assert.equal(walletBefore.gems, walletAfter.gems);
  assert.equal(transaction.status, 'pending');
  assert.equal(transaction.game_uid, 'AR-ORDER-3003');
  assert.equal(metadata.catalog_version, validOrder.body.catalog_version);
  assert.equal(metadata.category, 'currency');
  assert.equal(metadata.checkout.payment_method, 'card');
  assert.equal(metadata.checkout.currency, 'IDR');
  assert.equal(metadata.checkout.product.id, 'diamond_100');
  assert.equal(metadata.checkout.grant.live_total_amount, 100);
  assert.equal(metadata.checkout.bonus_policy.publication_state, 'published_not_active');
  assert.equal(metadata.checkout.checkout_policy.order_enabled, true);
});

test('webhook requires a valid signature, settles once, and transactions include stored game uid', async () => {
  const registered = await registerUser();
  const verifiedStatus = await linkAndVerifyUid(registered, 'ar-webhook-4004');

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_550',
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
  const auditActions = await AuditLog.findAll({
    where: { user_id: registered.user.id },
    order: [['createdAt', 'ASC']],
  });
  const metadata = JSON.parse(transaction.metadata);

  assert.equal(wallet.gems, 600);
  assert.equal(ledgerEntries.length, 1);
  assert.equal(transaction.status, 'success');
  assert.equal(transaction.game_uid, verifiedStatus.game_uid);
  assert.equal(metadata.payment.state, 'paid');
  assert.equal(metadata.payment.provider_status, 'SUCCESS');
  assert.equal(metadata.payment.provider_event_name, null);
  assert.equal(metadata.payment.provider_status_detail.normalized_status, 'success');
  assert.deepEqual(metadata.payment.provider_status_detail.settlement_path, [
    'paid',
    'granting',
    'success',
  ]);
  assert.equal(metadata.grant.state, 'success');
  assert.ok(metadata.grant.grant_id);
  assert.ok(auditActions.some((entry) => entry.action === 'TOPUP_PAID'));
  assert.ok(auditActions.some((entry) => entry.action === 'TOPUP_GRANTING'));
  assert.ok(auditActions.some((entry) => entry.action === 'TOPUP_SUCCESS'));

  const transactionsResponse = await request('/api/v1/users/transactions', {
    headers: authHeaders(registered.token),
  });

  assert.equal(transactionsResponse.response.status, 200);
  assert.equal(transactionsResponse.body.length, 1);
  assert.equal(transactionsResponse.body[0].status, 'success');
  assert.equal(transactionsResponse.body[0].granted_amount, 600);
  assert.equal(transactionsResponse.body[0].payment_method, 'google_pay');
  assert.equal(transactionsResponse.body[0].game_uid, verifiedStatus.game_uid);
  assert.equal(transactionsResponse.body[0].grant_status, 'success');
  assert.equal(transactionsResponse.body[0].payment_provider, 'airwallex');
  assert.equal(transactionsResponse.body[0].payment_provider_status, 'SUCCESS');
  assert.equal(transactionsResponse.body[0].payment_status_detail.normalized_status, 'success');
  assert.equal(transactionsResponse.body[0].catalog_version, metadata.catalog_version);
  assert.equal(transactionsResponse.body[0].product_category, 'currency');
  assert.equal(transactionsResponse.body[0].grant_breakdown.live_total_amount, 600);
});

test('cancelled webhook keeps the order cancelled and skips any grant', async () => {
  const registered = await registerUser();
  await linkAndVerifyUid(registered, 'ar-cancel-6006');

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'card',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const webhookPayload = {
    reference_id: orderResult.body.order_id,
    status: 'CANCELLED',
    amount: orderResult.body.amount,
    transaction_id: 'gw-ref-cancel-1',
  };

  const cancelledWebhook = await request('/api/v1/topup/webhook', {
    method: 'POST',
    headers: {
      'x-airwallex-signature': signPayload(webhookPayload),
    },
    body: webhookPayload,
  });

  assert.equal(cancelledWebhook.response.status, 200);
  assert.equal(cancelledWebhook.body.state, 'cancelled');

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  const transaction = await TopupTransaction.findOne({
    where: { order_id: orderResult.body.order_id },
  });
  const ledgerEntries = await GrantLedger.findAll({
    where: { transaction_id: transaction.id },
  });
  const metadata = JSON.parse(transaction.metadata);

  assert.equal(wallet.gems, 0);
  assert.equal(transaction.status, 'cancelled');
  assert.equal(metadata.payment.state, 'cancelled');
  assert.equal(ledgerEntries.length, 0);
});

test('successful payment can fall back to manual review when grant acknowledgment is not safe', async () => {
  const registered = await registerUser();
  const verifiedStatus = await linkAndVerifyUid(registered, 'ar-review-7007');

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'card',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const webhookPayload = {
    reference_id: orderResult.body.order_id,
    status: 'SUCCESS',
    amount: orderResult.body.amount,
    transaction_id: 'gw-ref-review-1',
  };

  const reviewWebhook = await request('/api/v1/topup/webhook', {
    method: 'POST',
    headers: {
      'x-airwallex-signature': signPayload(webhookPayload),
    },
    body: webhookPayload,
  });

  assert.equal(reviewWebhook.response.status, 200);
  assert.equal(reviewWebhook.body.state, 'needs_manual_review');

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  const transaction = await TopupTransaction.findOne({
    where: { order_id: orderResult.body.order_id },
  });
  const transactionsResponse = await request('/api/v1/users/transactions', {
    headers: authHeaders(registered.token),
  });
  const metadata = JSON.parse(transaction.metadata);

  assert.equal(wallet.gems, 0);
  assert.equal(transaction.game_uid, verifiedStatus.game_uid);
  assert.equal(transaction.status, 'needs_manual_review');
  assert.equal(metadata.payment.state, 'paid');
  assert.equal(metadata.grant.state, 'needs_manual_review');
  assert.ok(metadata.grant.grant_id);
  assert.equal(transactionsResponse.body[0].status, 'needs_manual_review');
  assert.equal(transactionsResponse.body[0].grant_status, 'needs_manual_review');
});

test('legacy transactions without game uid still serialize safely', async () => {
  const registered = await registerUser();

  await TopupTransaction.create({
    user_id: registered.user.id,
    order_id: `LEGACY-${Date.now()}`,
    amount: 10000,
    currency: 'IDR',
    status: 'pending',
    payment_method: 'card',
    metadata: JSON.stringify({ product_name: 'Legacy top-up' }),
  });

  const transactionsResponse = await request('/api/v1/users/transactions', {
    headers: authHeaders(registered.token),
  });

  assert.equal(transactionsResponse.response.status, 200);
  assert.equal(transactionsResponse.body.length, 1);
  assert.equal(transactionsResponse.body[0].game_uid, null);
});

test('dev simulator is disabled outside development and uses the same settlement flow in development', async () => {
  const registered = await registerUser();
  await linkAndVerifyUid(registered, 'ar-dev-5005');

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'bank_transfer',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const originalEnv = config.env;
  config.env = 'production';

  const blockedSimulation = await request('/api/v1/topup/dev/simulate-success', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      order_id: orderResult.body.order_id,
    },
  });

  assert.equal(blockedSimulation.response.status, 404);

  config.env = 'development';

  const simulated = await request('/api/v1/topup/dev/simulate-success', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      order_id: orderResult.body.order_id,
    },
  });

  assert.equal(simulated.response.status, 200);
  assert.equal(simulated.body.status, 'success');

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  assert.equal(wallet.gems, 100);

  config.env = originalEnv;
});

test('admin overview exposes monitoring data and admin actions can toggle users and settle pending mock orders', async () => {
  const admin = await registerUser();
  await promoteToAdmin(admin);

  const registered = await registerUser();
  await linkAndVerifyUid(registered, 'ar-admin-8008');

  const orderResult = await request('/api/v1/topup/create-order', {
    method: 'POST',
    headers: authHeaders(registered.token),
    body: {
      product_id: 'diamond_100',
      payment_method: 'card',
    },
  });

  assert.equal(orderResult.response.status, 201);

  const forbiddenOverview = await request('/api/v1/admin/overview', {
    headers: authHeaders(registered.token),
  });

  assert.equal(forbiddenOverview.response.status, 403);
  assert.equal(forbiddenOverview.body.code, 'AUTH_ADMIN_REQUIRED');

  const overview = await request('/api/v1/admin/overview', {
    headers: authHeaders(admin.token),
  });

  assert.equal(overview.response.status, 200);
  assert.ok(overview.body.stats.total_users >= 2);
  assert.ok(overview.body.recent_users.some((user) => user.id === registered.user.id));
  assert.ok(
    overview.body.recent_transactions.some(
      (transaction) => transaction.order_id === orderResult.body.order_id,
    ),
  );

  const toggleOff = await request(`/api/v1/admin/users/${registered.user.id}/toggle-active`, {
    method: 'POST',
    headers: authHeaders(admin.token),
  });

  assert.equal(toggleOff.response.status, 200);
  assert.equal(toggleOff.body.user.is_active, false);

  const toggleOn = await request(`/api/v1/admin/users/${registered.user.id}/toggle-active`, {
    method: 'POST',
    headers: authHeaders(admin.token),
  });

  assert.equal(toggleOn.response.status, 200);
  assert.equal(toggleOn.body.user.is_active, true);

  const originalEnv = config.env;
  config.env = 'development';

  const simulated = await request(
    `/api/v1/admin/transactions/${encodeURIComponent(orderResult.body.order_id)}/simulate-success`,
    {
      method: 'POST',
      headers: authHeaders(admin.token),
    },
  );

  assert.equal(simulated.response.status, 200);
  assert.equal(simulated.body.status, 'success');
  assert.equal(simulated.body.transaction.order_id, orderResult.body.order_id);

  const wallet = await Wallet.findOne({ where: { user_id: registered.user.id } });
  assert.equal(wallet.gems, 100);

  config.env = originalEnv;
});

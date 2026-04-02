const crypto = require('crypto');
const config = require('../config/env');

let cachedToken = null;
let cachedTokenExpiresAt = 0;

const isConfigured = () =>
  Boolean(config.airwallex.enabled && config.airwallex.clientId && config.airwallex.apiKey);

const isMockMode = () => config.airwallex.mockMode || !isConfigured();

const buildHeaders = (accessToken) => {
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${accessToken}`,
  };

  if (config.airwallex.apiVersion) {
    headers['x-api-version'] = config.airwallex.apiVersion;
  }

  return headers;
};

const parseJsonSafely = async (response) => {
  const raw = await response.text();

  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    return { raw };
  }
};

const getAccessToken = async () => {
  if (cachedToken && Date.now() < cachedTokenExpiresAt) {
    return cachedToken;
  }

  if (!isConfigured()) {
    const error = new Error('Airwallex credentials are not configured');
    error.statusCode = 503;
    throw error;
  }

  const response = await fetch(`${config.airwallex.baseUrl}/api/v1/authentication/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-client-id': config.airwallex.clientId,
      'x-api-key': config.airwallex.apiKey,
    },
  });

  const data = await parseJsonSafely(response);

  if (!response.ok) {
    const error = new Error('Failed to authenticate with Airwallex');
    error.statusCode = response.status || 502;
    error.details = data;
    throw error;
  }

  const token = data.token || data.access_token;

  if (!token) {
    const error = new Error('Airwallex authentication did not return a token');
    error.statusCode = 502;
    error.details = data;
    throw error;
  }

  const expiresInSeconds = Number(data.expires_in || 900);
  cachedToken = token;
  cachedTokenExpiresAt = Date.now() + Math.max(expiresInSeconds - 60, 60) * 1000;

  return cachedToken;
};

const getMockPaymentUrl = (orderId) =>
  `${config.appBaseUrl}/mock-checkout?provider=airwallex&order_id=${encodeURIComponent(orderId)}`;

const extractPaymentUrl = (payload) =>
  payload?.payment_url ||
  payload?.checkout_url ||
  payload?.redirect_url ||
  payload?.payment_link?.url ||
  payload?.links?.checkout ||
  payload?.next_action?.url ||
  payload?.next_action?.redirect_url ||
  payload?.data?.payment_url ||
  payload?.data?.checkout_url ||
  payload?.data?.redirect_url ||
  payload?.data?.payment_link?.url ||
  payload?.data?.links?.checkout ||
  payload?.data?.next_action?.url ||
  payload?.data?.next_action?.redirect_url ||
  null;

const createPaymentIntentBody = ({
  orderId,
  amount,
  currency,
  userId,
  product,
  paymentMethod,
}) => ({
  request_id: `topup_${orderId}`,
  amount: Number(amount),
  currency,
  merchant_order_id: orderId,
  return_url: `${config.airwallex.returnUrl}?order_id=${encodeURIComponent(orderId)}`,
  metadata: {
    order_id: orderId,
    user_id: String(userId),
    product_id: product.id,
    product_name: product.name,
    payment_method: paymentMethod,
  },
});

const createPaymentSession = async ({
  orderId,
  amount,
  currency,
  userId,
  product,
  paymentMethod,
}) => {
  if (isMockMode()) {
    const requestBody = createPaymentIntentBody({
      orderId,
      amount,
      currency,
      userId,
      product,
      paymentMethod,
    });

    return {
      provider: 'airwallex',
      paymentUrl: getMockPaymentUrl(orderId),
      providerReference: `mock_${orderId}`,
      metadata: {
        mock: true,
        requestBody,
        requestId: requestBody.request_id,
        returnUrl: requestBody.return_url,
      },
    };
  }

  const accessToken = await getAccessToken();
  const requestBody = createPaymentIntentBody({
    orderId,
    amount,
    currency,
    userId,
    product,
    paymentMethod,
  });

  const response = await fetch(`${config.airwallex.baseUrl}/api/v1/pa/payment_intents/create`, {
    method: 'POST',
    headers: buildHeaders(accessToken),
    body: JSON.stringify(requestBody),
  });

  const data = await parseJsonSafely(response);

  if (!response.ok) {
    const error = new Error('Failed to create Airwallex payment intent');
    error.statusCode = response.status || 502;
    error.details = data;
    throw error;
  }

  const paymentUrl = extractPaymentUrl(data);
  const providerReference =
    data.id ||
    data.payment_intent_id ||
    data.payment_intent?.id ||
    data.data?.id ||
    data.data?.payment_intent_id ||
    null;

  return {
    provider: 'airwallex',
    paymentUrl,
    providerReference,
    metadata: {
      requestBody,
      requestId: requestBody.request_id,
      returnUrl: requestBody.return_url,
      airwallex_response: data,
    },
  };
};

const signatureCandidates = (rawBody, timestamp) => {
  const candidates = [rawBody || ''];

  if (timestamp) {
    candidates.push(`${timestamp}.${rawBody || ''}`);
    candidates.push(`${timestamp}${rawBody || ''}`);
  }

  return candidates;
};

const normalizeSignatureHeader = (value) => {
  if (!value || typeof value !== 'string') {
    return [];
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return [];
  }

  if (!trimmed.includes('=')) {
    return [trimmed];
  }

  return trimmed
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.split('=').slice(1).join('='))
    .filter(Boolean);
};

const verifyWebhookSignature = ({ rawBody, headers = {}, payload }) => {
  const secret = config.airwallex.webhookSecret;

  if (!secret) {
    return false;
  }

  const signatureHeader =
    headers['x-airwallex-signature'] ||
    headers['x-airwallet-signature'] ||
    headers['x-signature'] ||
    headers['x-webhook-signature'];
  const timestamp =
    headers['x-airwallex-timestamp'] ||
    headers['x-timestamp'] ||
    headers['x-webhook-timestamp'] ||
    '';

  const signatures = normalizeSignatureHeader(signatureHeader);

  const body = rawBody || (payload ? JSON.stringify(payload) : '');

  const validCandidates = signatureCandidates(body, timestamp).map((candidate) =>
    crypto.createHmac('sha256', secret).update(candidate).digest('hex'),
  );

  return signatures.some((incoming) =>
    validCandidates.some(
      (expected) =>
        incoming.length === expected.length &&
        crypto.timingSafeEqual(Buffer.from(incoming), Buffer.from(expected)),
    ),
  );
};

const mapStatusFromEvent = (value) => {
  const normalized = String(value || '')
    .trim()
    .toUpperCase();

  if (normalized === 'SUCCEEDED' || normalized === 'SUCCESS' || normalized === 'PAID') {
    return 'SUCCESS';
  }

  if (normalized === 'FAILED') {
    return 'FAILED';
  }

  if (normalized === 'CANCELLED' || normalized === 'CANCELED') {
    return 'CANCELLED';
  }

  if (normalized === 'EXPIRED') {
    return 'EXPIRED';
  }

  return normalized;
};

const extractWebhookData = (payload = {}) => {
  const eventName = payload.name || payload.event_type || payload.type || '';
  const eventObject = payload.data?.object || payload.object || payload.data || payload;

  const referenceId =
    eventObject.merchant_order_id ||
    eventObject.order_id ||
    eventObject.reference_id ||
    eventObject.metadata?.order_id ||
    payload.reference_id ||
    null;

  const providerStatus =
    mapStatusFromEvent(eventObject.status) ||
    (String(eventName).includes('succeed') ? 'SUCCESS' : null) ||
    (String(eventName).includes('fail') ? 'FAILED' : null);

  const providerAmount = eventObject.amount || eventObject.payment_amount || payload.amount || null;

  const externalRef =
    eventObject.id || eventObject.payment_intent_id || payload.id || payload.transaction_id || null;

  return {
    eventName,
    referenceId,
    providerStatus,
    providerAmount,
    externalRef,
  };
};

module.exports = {
  createPaymentSession,
  verifyWebhookSignature,
  extractWebhookData,
  isAirwallexConfigured: isConfigured,
  isAirwallexMockMode: isMockMode,
};

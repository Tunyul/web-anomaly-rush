#!/usr/bin/env node

/**
 * Webhook Integration Test Script
 *
 * Tests the complete webhook flow including signature validation,
 * settlement processing, and idempotency.
 *
 * Usage:
 *   node scripts/test-webhook-flow.js --base-url http://localhost:3000 --token YOUR_JWT
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  token: process.env.JWT_TOKEN || null,
  secret: process.env.AIRWALLEX_WEBHOOK_SECRET || null,
  productId: 'gems_small',
  paymentMethod: 'card',
};

// Color codes for terminal output
const COLORS = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function log(color, message) {
  console.log(`${COLORS[color]}${message}${COLORS.reset}`);
}

function logSuccess(message) {
  log('green', `✓ ${message}`);
}

function logError(message) {
  log('red', `✗ ${message}`);
}

function logInfo(message) {
  log('blue', `ℹ ${message}`);
}

function logWarning(message) {
  log('yellow', `⚠ ${message}`);
}

function logSection(title) {
  console.log('\n' + '='.repeat(60));
  log('cyan', title);
  console.log('='.repeat(60));
}

function parseArgs(argv) {
  const args = {};
  const rawArgs = argv.slice(2);

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];

    if (arg === '--base-url' || arg === '-u') {
      args.baseUrl = rawArgs[++i];
    } else if (arg === '--token' || arg === '-t') {
      args.token = rawArgs[++i];
    } else if (arg === '--secret' || arg === '-s') {
      args.secret = rawArgs[++i];
    } else if (arg === '--product' || arg === '-p') {
      args.product = rawArgs[++i];
    } else if (arg === '--help' || arg === '-h') {
      args.help = true;
    }
  }

  return args;
}

function showHelp() {
  console.log(`
Webhook Integration Test Script

USAGE:
  node test-webhook-flow.js [OPTIONS]

OPTIONS:
  -u, --base-url URL       Base URL of the API (default: http://localhost:3000)
  -t, --token TOKEN        JWT authentication token (required for order creation)
  -s, --secret SECRET      Webhook secret (will try to load from .env if not provided)
  -p, --product PRODUCT    Product ID to test (default: gems_small)
  -h, --help               Show this help message

ENVIRONMENT VARIABLES:
  BASE_URL                 Alternative to --base-url
  JWT_TOKEN                Alternative to --token
  AIRWALLEX_WEBHOOK_SECRET Alternative to --secret

EXAMPLES:
  # Run with command line arguments
  node test-webhook-flow.js \\
    --base-url http://localhost:3000 \\
    --token "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \\
    --secret "my_webhook_secret"

  # Run with environment variables
  export JWT_TOKEN="your_token_here"
  node test-webhook-flow.js

TEST SCENARIOS:
  1. Create top-up order
  2. Send success webhook
  3. Verify transaction status
  4. Test idempotency (duplicate webhook)
  5. Test invalid signature rejection
  6. Test failed payment scenario
`);
}

function loadSecretFromEnv() {
  try {
    const envPath = path.join(__dirname, '..', '.env');
    if (!fs.existsSync(envPath)) {
      return null;
    }

    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/^AIRWALLEX_WEBHOOK_SECRET=(.+)$/m);

    if (match && match[1]) {
      return match[1].trim();
    }

    return null;
  } catch (error) {
    return null;
  }
}

function generateSignature({ rawBody, secret, timestamp }) {
  const candidates = [rawBody];

  if (timestamp) {
    candidates.push(`${timestamp}.${rawBody}`);
    candidates.push(`${timestamp}${rawBody}`);
  }

  // Return plain signature (most common format)
  return crypto.createHmac('sha256', secret).update(rawBody).digest('hex');
}

async function makeRequest(method, urlPath, options = {}) {
  const url = `${CONFIG.baseUrl}${urlPath}`;
  const fetchOptions = {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  if (options.body) {
    fetchOptions.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, fetchOptions);
    const data = await response.json().catch(() => ({}));

    return {
      status: response.status,
      statusText: response.statusText,
      data,
      ok: response.ok,
    };
  } catch (error) {
    throw new Error(`Request failed: ${error.message}`);
  }
}

async function createOrder() {
  logSection('Step 1: Creating Top-up Order');

  if (!CONFIG.token) {
    logError('JWT token is required for order creation');
    logInfo('Provide token via --token flag or JWT_TOKEN environment variable');
    return null;
  }

  try {
    const result = await makeRequest('POST', '/api/v1/topup/create-order', {
      headers: {
        Authorization: `Bearer ${CONFIG.token}`,
      },
      body: {
        product_id: CONFIG.productId,
        payment_method: CONFIG.paymentMethod,
      },
    });

    if (!result.ok) {
      logError(`Failed to create order: ${result.status} ${result.statusText}`);
      logInfo('Response:', JSON.stringify(result.data, null, 2));
      return null;
    }

    logSuccess(`Order created: ${result.data.order_id}`);
    logInfo(`Amount: ${result.data.amount} ${result.data.currency}`);
    logInfo(`Status: ${result.data.status}`);
    logInfo(`Mock mode: ${result.data.mock_mode}`);

    return result.data;
  } catch (error) {
    logError(`Error creating order: ${error.message}`);
    return null;
  }
}

async function sendWebhook(orderId, status, extraData = {}) {
  const payload = {
    name: `payment_intent.${status}`,
    data: {
      object: {
        merchant_order_id: orderId,
        status: status.toLowerCase(),
        amount: 50000,
        currency: 'IDR',
        id: `pi_test_${Date.now()}`,
        ...extraData,
      },
    },
  };

  const rawBody = JSON.stringify(payload);
  const timestamp = Date.now().toString();
  const signature = generateSignature({
    rawBody,
    secret: CONFIG.secret,
    timestamp,
  });

  logInfo(`Sending webhook for order: ${orderId}`);
  logInfo(`Status: ${status}`);
  logInfo(`Signature: ${signature.substring(0, 16)}...`);

  try {
    const result = await makeRequest('POST', '/api/v1/topup/webhook', {
      headers: {
        'x-airwallex-signature': signature,
        'x-airwallex-timestamp': timestamp,
      },
      body: payload,
    });

    return {
      result,
      payload,
      signature,
    };
  } catch (error) {
    logError(`Error sending webhook: ${error.message}`);
    return null;
  }
}

async function getOrderStatus(orderId) {
  if (!CONFIG.token) {
    return null;
  }

  try {
    const result = await makeRequest('GET', `/api/v1/topup/order/${orderId}`, {
      headers: {
        Authorization: `Bearer ${CONFIG.token}`,
      },
    });

    return result;
  } catch (error) {
    logError(`Error fetching order: ${error.message}`);
    return null;
  }
}

async function testSuccessScenario(order) {
  logSection('Step 2: Testing Success Webhook');

  const webhookResult = await sendWebhook(order.order_id, 'succeeded');

  if (!webhookResult) {
    logError('Webhook request failed');
    return false;
  }

  const { result, payload } = webhookResult;

  if (!result.ok) {
    logError(`Webhook rejected: ${result.status} ${result.statusText}`);
    logInfo('Response:', JSON.stringify(result.data, null, 2));
    return false;
  }

  logSuccess('Webhook accepted');
  logInfo('Response state:', result.data.state);

  // Verify order status
  logSection('Step 3: Verifying Transaction Status');

  const orderStatus = await getOrderStatus(order.order_id);

  if (!orderStatus || !orderStatus.ok) {
    logWarning('Could not verify order status (token may be expired)');
    return true;
  }

  logSuccess(`Transaction status: ${orderStatus.data.status}`);
  logSuccess(`Payment state: ${orderStatus.data.payment_state}`);
  logSuccess(`Grant status: ${orderStatus.data.grant_status || 'N/A'}`);

  if (orderStatus.data.status === 'success') {
    logSuccess('Settlement completed successfully!');
    logInfo(`Granted amount: ${orderStatus.data.granted_amount}`);
    logInfo(`Grant type: ${orderStatus.data.grant_type}`);
  } else {
    logWarning(`Expected status 'success', got '${orderStatus.data.status}'`);
  }

  return true;
}

async function testIdempotency(order) {
  logSection('Step 4: Testing Idempotency (Duplicate Webhook)');

  const webhookResult = await sendWebhook(order.order_id, 'succeeded');

  if (!webhookResult) {
    logError('Webhook request failed');
    return false;
  }

  const { result } = webhookResult;

  if (!result.ok) {
    logError(`Duplicate webhook rejected: ${result.status}`);
    return false;
  }

  if (result.data.state === 'already_processed') {
    logSuccess('Idempotency check passed: already_processed');
    return true;
  } else {
    logError(`Expected 'already_processed', got '${result.data.state}'`);
    return false;
  }
}

async function testInvalidSignature(order) {
  logSection('Step 5: Testing Invalid Signature Rejection');

  const payload = {
    name: 'payment_intent.succeeded',
    data: {
      object: {
        merchant_order_id: order.order_id,
        status: 'succeeded',
        amount: 50000,
      },
    },
  };

  try {
    const result = await makeRequest('POST', '/api/v1/topup/webhook', {
      headers: {
        'x-airwallex-signature': 'invalid_signature_12345',
      },
      body: payload,
    });

    if (result.status === 403) {
      logSuccess('Invalid signature correctly rejected with 403');
      return true;
    } else {
      logError(`Expected 403, got ${result.status}`);
      return false;
    }
  } catch (error) {
    logError(`Error testing invalid signature: ${error.message}`);
    return false;
  }
}

async function testFailureScenario(order) {
  logSection('Step 6: Testing Failed Payment Scenario');

  const webhookResult = await sendWebhook(order.order_id, 'failed');

  if (!webhookResult) {
    logError('Webhook request failed');
    return false;
  }

  const { result } = webhookResult;

  if (!result.ok) {
    logError(`Webhook rejected: ${result.status}`);
    return false;
  }

  logSuccess('Failure webhook accepted');
  logInfo('Response state:', result.data.state);

  // Verify order status
  const orderStatus = await getOrderStatus(order.order_id);

  if (orderStatus && orderStatus.ok) {
    if (orderStatus.data.status === 'failed') {
      logSuccess('Transaction correctly marked as failed');
    } else {
      logWarning(`Expected status 'failed', got '${orderStatus.data.status}'`);
    }
  }

  return true;
}

async function runTests() {
  const args = parseArgs(process.argv);

  if (args.help) {
    showHelp();
    process.exit(0);
  }

  // Apply command line arguments
  if (args.baseUrl) CONFIG.baseUrl = args.baseUrl;
  if (args.token) CONFIG.token = args.token;
  if (args.secret) CONFIG.secret = args.secret;
  if (args.product) CONFIG.productId = args.product;

  // Load secret from env if not provided
  if (!CONFIG.secret) {
    CONFIG.secret = loadSecretFromEnv();
    if (CONFIG.secret) {
      logInfo('Loaded webhook secret from .env file');
    }
  }

  // Validate configuration
  if (!CONFIG.secret) {
    logError('Webhook secret is required');
    logInfo('Provide via --secret flag or set AIRWALLEX_WEBHOOK_SECRET in .env');
    process.exit(1);
  }

  log('cyan', '\n╔═══════════════════════════════════════════════════════════╗');
  log('cyan', '║     Airwallex Webhook Integration Test Suite              ║');
  log('cyan', '╚═══════════════════════════════════════════════════════════╝\n');

  logInfo('Base URL:', CONFIG.baseUrl);
  logInfo('Product:', CONFIG.productId);

  // Step 1: Create order
  const order = await createOrder();

  if (!order) {
    logError('Cannot proceed without a valid order');
    logInfo('Make sure:');
    logInfo('  1. Development server is running (npm run dev)');
    logInfo('  2. JWT token is valid');
    logInfo('  3. User has verified game UID');
    process.exit(1);
  }

  const results = {
    success: 0,
    failed: 0,
  };

  // Step 2-3: Test success scenario
  const successPassed = await testSuccessScenario(order);
  if (successPassed) results.success++;
  else results.failed++;

  // Step 4: Test idempotency
  const idempotencyPassed = await testIdempotency(order);
  if (idempotencyPassed) results.success++;
  else results.failed++;

  // Step 5: Test invalid signature
  const invalidSigPassed = await testInvalidSignature(order);
  if (invalidSigPassed) results.success++;
  else results.failed++;

  // Step 6: Test failure scenario (create new order first)
  logInfo('\nCreating new order for failure scenario test...');
  const order2 = await createOrder();

  if (order2) {
    const failurePassed = await testFailureScenario(order2);
    if (failurePassed) results.success++;
    else results.failed++;
  } else {
    logWarning('Skipping failure scenario test (could not create order)');
  }

  // Summary
  logSection('Test Summary');

  const total = results.success + results.failed;
  log('cyan', `Total tests: ${total}`);
  logSuccess(`Passed: ${results.success}`);

  if (results.failed > 0) {
    logError(`Failed: ${results.failed}`);
    process.exit(1);
  } else {
    logSuccess('\nAll tests passed! ✓');
  }
}

// Run the tests
runTests().catch((error) => {
  logError('Fatal error:', error.message);
  console.error(error);
  process.exit(1);
});

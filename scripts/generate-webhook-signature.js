#!/usr/bin/env node

/**
 * Webhook Signature Generator
 *
 * Generates valid HMAC-SHA256 signatures for testing Airwallex webhooks.
 *
 * Usage:
 *   node scripts/generate-webhook-signature.js --secret YOUR_SECRET --payload '{"test":"data"}'
 *   node scripts/generate-webhook-signature.js -s YOUR_SECRET -p '{"test":"data"}' -t 1234567890
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = {};
  const rawArgs = argv.slice(2);

  for (let i = 0; i < rawArgs.length; i++) {
    const arg = rawArgs[i];

    if (arg === '--secret' || arg === '-s') {
      args.secret = rawArgs[++i];
    } else if (arg === '--payload' || arg === '-p') {
      args.payload = rawArgs[++i];
    } else if (arg === '--timestamp' || arg === '-t') {
      args.timestamp = rawArgs[++i];
    } else if (arg === '--file' || arg === '-f') {
      args.file = rawArgs[++i];
    } else if (arg === '--help' || arg === '-h') {
      args.help = true;
    }
  }

  return args;
}

function showHelp() {
  console.log(`
Webhook Signature Generator for Airwallex Integration

USAGE:
  node generate-webhook-signature.js [OPTIONS]

OPTIONS:
  -s, --secret SECRET       Webhook secret key (required)
  -p, --payload PAYLOAD     JSON payload string (required if not using --file)
  -f, --file FILE           Path to JSON file containing payload (alternative to --payload)
  -t, --timestamp TIMESTAMP Unix timestamp (optional, for timestamped signatures)
  -h, --help                Show this help message

EXAMPLES:
  # Generate signature with inline payload
  node generate-webhook-signature.js \\
    --secret "my_webhook_secret" \\
    --payload '{"name":"payment_intent.succeeded","data":{"object":{"merchant_order_id":"TOPUP-123"}}}'

  # Generate signature with timestamp
  node generate-webhook-signature.js \\
    -s "my_webhook_secret" \\
    -p '{"test":"data"}' \\
    -t 1712851200

  # Generate signature from file
  node generate-webhook-signature.js \\
    -s "my_webhook_secret" \\
    -f webhook-payload.json

OUTPUT:
  The script outputs all valid signature variants that can be used in the
  x-airwallex-signature header.

ENVIRONMENT:
  If --secret is not provided, the script will attempt to read AIRWALLEX_WEBHOOK_SECRET
  from the .env file in the project root.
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

function generateSignatures({ rawBody, secret, timestamp }) {
  const candidates = [rawBody];

  if (timestamp) {
    candidates.push(`${timestamp}.${rawBody}`);
    candidates.push(`${timestamp}${rawBody}`);
  }

  return candidates.map((candidate) => ({
    format: candidate === rawBody ? 'plain' : candidate.includes('.') ? 'dotted' : 'concatenated',
    signature: crypto.createHmac('sha256', secret).update(candidate).digest('hex'),
  }));
}

function main() {
  const args = parseArgs(process.argv);

  if (args.help) {
    showHelp();
    process.exit(0);
  }

  // Get secret
  let secret = args.secret;
  if (!secret) {
    secret = loadSecretFromEnv();
    if (!secret) {
      console.error('ERROR: Webhook secret not provided.');
      console.error('Use --secret flag or set AIRWALLEX_WEBHOOK_SECRET in .env file');
      process.exit(1);
    }
    console.log('Using secret from .env file');
  }

  // Get payload
  let payload;
  if (args.file) {
    try {
      const filePath = path.resolve(args.file);
      payload = fs.readFileSync(filePath, 'utf-8');
      console.log(`Loaded payload from: ${filePath}`);
    } catch (error) {
      console.error(`ERROR: Failed to read file: ${args.file}`);
      console.error(error.message);
      process.exit(1);
    }
  } else if (args.payload) {
    payload = args.payload;
  } else {
    console.error('ERROR: Payload not provided.');
    console.error('Use --payload or --file to provide webhook payload');
    process.exit(1);
  }

  // Validate JSON
  try {
    JSON.parse(payload);
  } catch (error) {
    console.error('ERROR: Invalid JSON payload');
    console.error(error.message);
    process.exit(1);
  }

  // Generate signatures
  const timestamp = args.timestamp || null;
  const signatures = generateSignatures({
    rawBody: payload,
    secret,
    timestamp,
  });

  // Output results
  console.log('\n=== Webhook Signatures ===\n');
  console.log('Payload length:', payload.length, 'bytes');
  if (timestamp) {
    console.log('Timestamp:', timestamp);
  }
  console.log('\nValid signature variants:\n');

  signatures.forEach((sig, index) => {
    console.log(`[${index + 1}] Format: ${sig.format}`);
    console.log(`    Header: x-airwallex-signature: ${sig.signature}`);
    if (timestamp && sig.format !== 'plain') {
      console.log(`    With timestamp: ${timestamp}`);
    }
    console.log();
  });

  console.log('=== cURL Example ===\n');
  const firstSig = signatures[0].signature;
  const curlCmd = `curl -X POST http://localhost:3000/api/v1/topup/webhook \\
  -H "Content-Type: application/json" \\
  -H "x-airwallex-signature: ${firstSig}"${timestamp ? ` \\\n  -H "x-airwallex-timestamp: ${timestamp}"` : ''} \\
  -d '${payload.replace(/'/g, "'\\''")}'`;

  console.log(curlCmd);
  console.log();
}

main();

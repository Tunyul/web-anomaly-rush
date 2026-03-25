#!/usr/bin/env node

/**
 * MCP Helper: Environment Validation
 * Checks required environment variables and configuration
 */

const fs = require('fs');
const path = require('path');

const REQUIRED_ENV = [
  'NODE_ENV',
  'PORT',
  'JWT_SECRET',
  'JWT_REFRESH_SECRET',
];

const OPTIONAL_ENV = [
  'AIRWALLEX_ENABLED',
  'AIRWALLEX_CLIENT_ID',
  'AIRWALLEX_API_KEY',
  'AIRWALLEX_WEBHOOK_SECRET',
  'AIRWALLEX_BASE_URL',
  'DATABASE_URL',
  'DB_DIALECT',
  'CORS_ORIGINS',
  'LOG_LEVEL',
];

console.log('\n📋 Environment Check Report\n');

// Check .env exists
const envPath = path.join(__dirname, '../.env');
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file NOT FOUND');
  console.log('   Create from: cp .env.example .env\n');
  process.exit(1);
}

console.log('✅ .env file exists\n');

// Load env
require('dotenv').config({ path: envPath });

// Check required vars
console.log('REQUIRED Variables:');
let requiredPass = true;
REQUIRED_ENV.forEach(key => {
  const value = process.env[key];
  if (!value) {
    console.log(`  ❌ ${key}: MISSING`);
    requiredPass = false;
  } else {
    const masked = key.includes('SECRET') ? '***' : value;
    console.log(`  ✅ ${key}: ${masked}`);
  }
});

console.log('\nOPTIONAL Variables:');
OPTIONAL_ENV.forEach(key => {
  const value = process.env[key];
  if (value) {
    const masked = key.includes('SECRET') || key.includes('KEY') ? '***' : value;
    console.log(`  ✅ ${key}: ${masked}`);
  } else {
    console.log(`  ⚪ ${key}: not set (optional)`);
  }
});

console.log('\nValidation:');
if (!requiredPass) {
  console.log('❌ Some required variables missing!\n');
  process.exit(1);
}

// Check JWT_SECRET length
if (process.env.JWT_SECRET && process.env.JWT_SECRET.length < 32) {
  console.log('⚠️  JWT_SECRET should be 32+ chars\n');
} else {
  console.log('✅ JWT_SECRET length is secure\n');
}

console.log('✅ Environment validation PASSED\n');

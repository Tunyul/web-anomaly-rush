#!/usr/bin/env node

/**
 * MCP Helper: Database Reset
 * Resets database to fresh seed state (development only)
 */

const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../database.sqlite');

if (process.env.NODE_ENV === 'production') {
  console.error('❌ BLOCKED: Cannot reset database in PRODUCTION!');
  process.exit(1);
}

console.log('\n🗑️  Database Reset\n');

if (fs.existsSync(dbPath)) {
  fs.unlinkSync(dbPath);
  console.log(`✅ Deleted: ${dbPath}`);
} else {
  console.log(`ℹ️  Database file not found (will be created on first run)`);
}

console.log('\n📝 Next steps:');
console.log('  1. Start dev server: npm run dev');
console.log('  2. Server will auto-create database and run migrations');
console.log('  3. Check src/models/index.js for seed data\n');

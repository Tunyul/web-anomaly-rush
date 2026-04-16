#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');

const migrationsDir = path.join(__dirname, '../src/db/migrations');
const rawName = process.argv.slice(2).join('-');
const slug = String(rawName || '')
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slug) {
  console.error('Usage: npm run migrate:create -- <migration-name>');
  process.exit(1);
}

const timestamp = new Date()
  .toISOString()
  .replace(/[-:TZ.]/g, '')
  .slice(0, 14);
const fileName = `${timestamp}-${slug}.js`;
const targetPath = path.join(migrationsDir, fileName);

if (fs.existsSync(targetPath)) {
  console.error(`Migration already exists: ${fileName}`);
  process.exit(1);
}

fs.mkdirSync(migrationsDir, { recursive: true });
fs.writeFileSync(
  targetPath,
  `'use strict';\n\nasync function up({ context: queryInterface }) {\n  // TODO: implement migration up\n}\n\nasync function down({ context: queryInterface }) {\n  // TODO: implement migration down\n}\n\nmodule.exports = { up, down };\n`,
  'utf8',
);

console.log(path.relative(process.cwd(), targetPath));

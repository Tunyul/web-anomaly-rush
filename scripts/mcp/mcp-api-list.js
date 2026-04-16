#!/usr/bin/env node

/**
 * MCP Helper: API Endpoint Listing
 * Lists all API endpoints from routes config
 */

const fs = require('fs');
const path = require('path');

const routesDir = path.join(__dirname, '../src/routes');

console.log('\n🔗 API Endpoints Quick Reference\n');

const categories = {
  Auth: { file: 'authRoutes.js', prefix: '/api/v1/auth' },
  Topup: { file: 'topupRoutes.js', prefix: '/api/v1/topup' },
  User: { file: 'userRoutes.js', prefix: '/api/v1/users' },
  Product: { file: 'productRoutes.js', prefix: '/api/v1/products' },
  Public: { file: 'publicRoutes.js', prefix: '/api/v1/public' },
  Admin: { file: 'adminRoutes.js', prefix: '/api/v1/admin' },
};

Object.entries(categories).forEach(([label, config]) => {
  const { file, prefix } = config;
  const filePath = path.join(routesDir, file);

  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${label}: ${file} not found`);
    return;
  }

  console.log(`\n📌 ${label} Endpoints:`);
  const content = fs.readFileSync(filePath, 'utf-8');

  // Simple regex to find router.get/post/put/delete patterns
  const patterns = [
    { method: 'GET', regex: /router\.get\(\s*['"](\/[^'"]*)['"]/g },
    { method: 'POST', regex: /router\.post\(\s*['"](\/[^'"]*)['"]/g },
    { method: 'PUT', regex: /router\.put\(\s*['"](\/[^'"]*)['"]/g },
    { method: 'DELETE', regex: /router\.delete\(\s*['"](\/[^'"]*)['"]/g },
  ];

  const endpoints = [];
  patterns.forEach(({ method, regex }) => {
    let match;
    while ((match = regex.exec(content)) !== null) {
      endpoints.push({ method, path: match[1] });
    }
  });

  if (endpoints.length === 0) {
    console.log('  (no endpoints found)');
  } else {
    endpoints.forEach(({ method, path }) => {
      const colors = {
        GET: '📖',
        POST: '➕',
        PUT: '🔄',
        DELETE: '🗑️',
      };
      console.log(`  ${colors[method]} ${method.padEnd(6)} ${prefix}${path}`);
    });
  }
});

console.log('\n💡 Full API docs: http://localhost:3000/api-docs\n');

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
  Auth: 'authRoutes.js',
  Topup: 'topupRoutes.js',
  User: 'userRoutes.js',
  Product: 'productRoutes.js',
};

Object.entries(categories).forEach(([label, file]) => {
  const filePath = path.join(routesDir, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${label}: ${file} not found`);
    return;
  }

  console.log(`\n📌 ${label} Endpoints:`);
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Simple regex to find router.get/post/put/delete patterns
  const patterns = [
    { method: 'GET', regex: /router\.get\(['"](\/[^'"]*)['"]/g },
    { method: 'POST', regex: /router\.post\(['"](\/[^'"]*)['"]/g },
    { method: 'PUT', regex: /router\.put\(['"](\/[^'"]*)['"]/g },
    { method: 'DELETE', regex: /router\.delete\(['"](\/[^'"]*)['"]/g },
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
      console.log(`  ${colors[method]} ${method.padEnd(6)} /api/v1${path}`);
    });
  }
});

console.log('\n💡 Full API docs: http://localhost:3000/api-docs\n');

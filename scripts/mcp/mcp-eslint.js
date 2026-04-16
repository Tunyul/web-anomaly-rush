#!/usr/bin/env node

/**
 * MCP Helper: ESLint Code Quality Integration
 * Run ESLint analysis for code quality and algorithm validation
 */

const { spawn } = require('child_process');
const path = require('path');

const eslintMcpPath = path.join(__dirname, '../node_modules/.bin/mcp');

console.log('\n🔍 ESLint MCP Helper');
console.log('====================\n');

console.log('Available commands:');
console.log('  • lint - Check code quality and style');
console.log('  • fix - Auto-fix linting issues');
console.log('  • analyze - Deep code analysis for algorithms');
console.log('  • rules - Show active ESLint rules\n');

console.log('Usage examples:');
console.log('  1. Lint payment processing code:');
console.log('     eslint-mcp lint src/services/airwallexService.js');
console.log('  2. Check settlement algorithms:');
console.log('     eslint-mcp analyze src/services/topupSettlementService.js');
console.log('  3. Auto-fix code style:');
console.log('     eslint-mcp fix src/controllers/*.js\n');

console.log('Quick test - Check ESLint MCP:');
console.log(`  node ${eslintMcpPath} --help\n`);

// If arguments provided, run the MCP directly
if (process.argv.length > 2) {
  const args = process.argv.slice(2);
  console.log(`Running: mcp ${args.join(' ')}\n`);

  const mcp = spawn('npx', ['@eslint/mcp', ...args], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });

  mcp.on('close', (code) => {
    console.log(`\nESLint MCP exited with code ${code}`);
    process.exit(code);
  });

  mcp.on('error', (err) => {
    console.error('Failed to start ESLint MCP:', err.message);
    console.log('\nMake sure @eslint/mcp is installed:');
    console.log('npm install --save-dev @eslint/mcp');
    process.exit(1);
  });
} else {
  console.log('Run with --help for detailed usage information.');
}

#!/usr/bin/env node

/**
 * MCP Helper: Chrome DevTools Integration
 * Launch Chrome DevTools for debugging UI/UX and payment flows
 */

const { spawn } = require('child_process');
const path = require('path');

const chromeMcpPath = path.join(__dirname, '../node_modules/.bin/chrome-devtools-mcp');

console.log('\n🔧 Chrome DevTools MCP Helper');
console.log('==============================\n');

console.log('Available commands:');
console.log('  • inspect - Inspect DOM elements and styles');
console.log('  • network - Monitor network requests (payment APIs)');
console.log('  • console - View console logs and errors');
console.log('  • performance - Profile page load and script performance');
console.log('  • security - Check security headers and certificates\n');

console.log('Usage examples:');
console.log('  1. Start dev server: npm run dev');
console.log('  2. Open Chrome DevTools in another terminal');
console.log('  3. Use this MCP to inspect payment flows, debug UI issues');
console.log('  4. Monitor network requests to Airwallex API\n');

console.log('Quick test - Launch Chrome DevTools MCP:');
console.log(`  node ${chromeMcpPath} --help\n`);

// If arguments provided, run the MCP directly
if (process.argv.length > 2) {
  const args = process.argv.slice(2);
  console.log(`Running: chrome-devtools-mcp ${args.join(' ')}\n`);

  const mcp = spawn('npx', ['chrome-devtools-mcp', ...args], {
    stdio: 'inherit',
    cwd: process.cwd(),
  });

  mcp.on('close', (code) => {
    console.log(`\nChrome DevTools MCP exited with code ${code}`);
    process.exit(code);
  });

  mcp.on('error', (err) => {
    console.error('Failed to start Chrome DevTools MCP:', err.message);
    console.log('\nMake sure chrome-devtools-mcp is installed:');
    console.log('npm install --save-dev chrome-devtools-mcp');
    process.exit(1);
  });
} else {
  console.log('Run with --help for detailed usage information.');
}

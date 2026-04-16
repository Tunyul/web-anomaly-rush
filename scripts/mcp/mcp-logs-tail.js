#!/usr/bin/env node

/**
 * MCP Helper: Log Tail
 * Tail log files in real-time for troubleshooting
 */

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const logType = process.argv[2] || 'combined';
const validTypes = ['error', 'combined'];
const logsDir = path.join(__dirname, '../logs');
const logFile = path.join(logsDir, `${logType}.log`);

if (!validTypes.includes(logType)) {
  console.error(`❌ Invalid log type: ${logType}`);
  console.error(`   Valid: ${validTypes.join(', ')}`);
  process.exit(1);
}

if (!fs.existsSync(logFile)) {
  console.error(`❌ Log file not found: ${logFile}`);
  console.error('   Start the dev server first: npm run dev');
  process.exit(1);
}

console.log(`\n📺 Tailing: ${logFile}`);
console.log('   (Press Ctrl+C to exit)\n');

// Use 'tail -f' to follow log file
const tail = spawn('tail', ['-f', logFile]);

tail.stdout.on('data', (data) => {
  process.stdout.write(data);
});

tail.stderr.on('data', (data) => {
  process.stderr.write(data);
});

tail.on('close', (code) => {
  process.exit(code);
});

// Graceful shutdown
process.on('SIGINT', () => {
  tail.kill();
  console.log('\n\nStopped\n');
  process.exit(0);
});

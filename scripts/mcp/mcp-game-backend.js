#!/usr/bin/env node

/**
 * MCP Helper: Game Backend Simulator
 * Simulasi latency, failure, dan timeout untuk backend game (Mock)
 */

const args = process.argv.slice(2);
const helpText = `
🎮 Game Backend Simulator MCP

Usage:
  npm run mcp:game-backend -- [action] [options]

Actions:
  ping          Ping the game backend server
  verify_uid    Simulate verifying a game UID
  grant         Simulate item grant to UID

Options:
  --latency     Simulate processing delay in ms (e.g. 2000)
  --fail-rate   Simulate random failure rate 0.0 to 1.0 (e.g. 0.3)
  --uid         Target Game UID for verify or grant
`;

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(helpText);
  process.exit(0);
}

const action = args[0];
let latency = 500;
let failRate = 0.0;
let uid = 'unknown';

// Parse options
for (let i = 1; i < args.length; i++) {
  if (args[i] === '--latency' && args[i + 1]) {
    latency = parseInt(args[i + 1], 10);
    i++;
  } else if (args[i] === '--fail-rate' && args[i + 1]) {
    failRate = parseFloat(args[i + 1]);
    i++;
  } else if (args[i] === '--uid' && args[i + 1]) {
    uid = args[i + 1];
    i++;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  console.log(`\n⏳ Simulating action: [${action.toUpperCase()}] with ${latency}ms latency...`);
  await sleep(latency);

  const isFailure = Math.random() < failRate;
  if (isFailure) {
    console.error(`❌ Action [${action}] FAILED (simulated server error / timeout)\n`);
    process.exit(1);
  }

  if (action === 'ping') {
    console.log('✅ Game Backend Server: ONLINE\n');
  } else if (action === 'verify_uid') {
    if (!uid || uid === 'unknown') {
      console.log('❌ Invalid UID provided for verification.\n');
      process.exit(1);
    }
    console.log(`✅ Game UID [${uid}] Verified.`);
    console.log(`Player Name: Anomaly_${uid.substring(0, 4)}`);
    console.log(`Level: ${Math.floor(Math.random() * 50) + 1}\n`);
  } else if (action === 'grant') {
    console.log(`✅ Grant SUCCESS to UID [${uid}]. Transaction acknowledged by Game Server.\n`);
  } else {
    console.log(`⚠️ Unknown action: ${action}\n`);
  }
}

run();

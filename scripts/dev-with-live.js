const { spawn } = require('node:child_process');
const path = require('node:path');

const nodeExecutable = process.execPath;
const projectRoot = path.resolve(__dirname, '..');
const nodemonBin = require.resolve('nodemon/bin/nodemon.js');
const viteBin = path.join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');

const sharedEnv = {
  ...process.env,
  FORCE_COLOR: process.stdout.isTTY ? '1' : process.env.FORCE_COLOR,
};

const children = new Set();
let shuttingDown = false;

const startProcess = (label, scriptPath, args, extraEnv = {}) => {
  const child = spawn(nodeExecutable, [scriptPath, ...args], {
    cwd: projectRoot,
    env: {
      ...sharedEnv,
      ...extraEnv,
    },
    stdio: 'inherit',
  });

  child.on('exit', (code, signal) => {
    children.delete(child);

    if (shuttingDown) {
      return;
    }

    shuttingDown = true;

    if (signal) {
      console.error(`[${label}] exited via signal ${signal}`);
    } else if (code !== 0) {
      console.error(`[${label}] exited with code ${code}`);
    }

    children.forEach((runningChild) => {
      runningChild.kill('SIGTERM');
    });

    process.exit(code ?? 1);
  });

  children.add(child);
  return child;
};

const shutdown = (signal) => {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;

  children.forEach((child) => {
    child.kill(signal);
  });
};

// Start server with nodemon (auto-restart on backend changes)
startProcess('server', nodemonBin, ['src/server.js']);

// Start UI build watcher (Vite HMR for frontend changes)
startProcess('ui', viteBin, ['build', '--watch', '--logLevel', 'error']);

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

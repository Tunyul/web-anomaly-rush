const { test, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'web-anomaly-rush-migrator-'));
const dbPath = path.join(tempDir, 'migrator.sqlite');
const repoRoot = path.join(__dirname, '..');
const migrationScriptPath = path.join(repoRoot, 'scripts/db-migrate.js');
const baselineMigrationName = '20260326190000-initial-schema.js';

const runMigrationCommand = (args) =>
  execFileSync(process.execPath, [migrationScriptPath, ...args], {
    cwd: repoRoot,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      JWT_SECRET: 'test-jwt-secret',
      JWT_REFRESH_SECRET: 'test-refresh-secret',
      DB_STORAGE: dbPath,
      SENTRY_ENABLED: 'false',
    },
    encoding: 'utf8',
  });

after(() => {
  fs.rmSync(tempDir, { recursive: true, force: true });
});

test('migration scripts can apply, report, and rollback the baseline schema', () => {
  const upOutput = runMigrationCommand(['up']);
  assert.match(upOutput, new RegExp(baselineMigrationName.replace(/\./g, '\\.')));

  const statusAfterUp = runMigrationCommand(['status']);
  assert.match(statusAfterUp, /Executed migrations:/);
  assert.match(statusAfterUp, new RegExp(baselineMigrationName.replace(/\./g, '\\.')));
  assert.match(statusAfterUp, /Pending migrations:\n\(none\)/);

  const downOutput = runMigrationCommand(['down']);
  assert.match(downOutput, new RegExp(baselineMigrationName.replace(/\./g, '\\.')));

  const statusAfterDown = runMigrationCommand(['status']);
  assert.match(statusAfterDown, /Executed migrations:\n\(none\)/);
  assert.match(
    statusAfterDown,
    new RegExp(`Pending migrations:\\n- ${baselineMigrationName.replace(/\./g, '\\.')}`),
  );
});

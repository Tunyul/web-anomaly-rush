const { test } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repoRoot = path.join(__dirname, '..');

const loadEnvModule = (env) =>
  execFileSync(
    process.execPath,
    [
      '-e',
      "const config = require('./src/config/env'); console.log(JSON.stringify({ env: config.env, dialect: config.db.dialect }));",
    ],
    {
      cwd: repoRoot,
      env: {
        ...process.env,
        ...env,
      },
      encoding: 'utf8',
    },
  );

test('production config rejects non-PostgreSQL database targets', () => {
  assert.throws(
    () =>
      loadEnvModule({
        NODE_ENV: 'production',
        JWT_SECRET: '12345678901234567890123456789012',
        JWT_REFRESH_SECRET: 'abcdefghijklmnopqrstuvwxyz123456',
        DB_DIALECT: 'mysql',
      }),
    /Production deployments must use PostgreSQL\./,
  );
});

test('production config accepts PostgreSQL targets with strong secrets', () => {
  const output = loadEnvModule({
    NODE_ENV: 'production',
    JWT_SECRET: '12345678901234567890123456789012',
    JWT_REFRESH_SECRET: 'abcdefghijklmnopqrstuvwxyz123456',
    DB_DIALECT: 'postgres',
  });

  const parsed = JSON.parse(output.trim());
  assert.equal(parsed.env, 'production');
  assert.equal(parsed.dialect, 'postgres');
});

#!/usr/bin/env node

const path = require('path');
const sqlite3 = require('sqlite3').verbose();

require('dotenv').config({
  path: path.join(__dirname, '../.env'),
});

const dbPath = path.resolve(process.env.DB_STORAGE || path.join(__dirname, '../database.sqlite'));
const db = new sqlite3.Database(dbPath);

const STATUS_VALUES = [
  'pending',
  'paid',
  'granting',
  'success',
  'failed',
  'cancelled',
  'needs_manual_review',
  'expired',
];

const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        reject(error);
        return;
      }

      resolve(this);
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(row);
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        reject(error);
        return;
      }

      resolve(rows);
    });
  });

const closeDb = () =>
  new Promise((resolve, reject) => {
    db.close((error) => {
      if (error) {
        reject(error);
        return;
      }

      resolve();
    });
  });

const ensureUserColumns = async () => {
  const columns = await all('PRAGMA table_info(users)');
  const names = new Set(columns.map((column) => column.name));

  if (!names.has('game_uid')) {
    await run('ALTER TABLE users ADD COLUMN game_uid TEXT');
  }

  if (!names.has('game_uid_verified')) {
    await run('ALTER TABLE users ADD COLUMN game_uid_verified INTEGER NOT NULL DEFAULT 0');
  }

  if (!names.has('game_uid_verified_at')) {
    await run('ALTER TABLE users ADD COLUMN game_uid_verified_at DATETIME');
  }

  if (!names.has('game_uid_link_method')) {
    await run(
      "ALTER TABLE users ADD COLUMN game_uid_link_method TEXT NOT NULL DEFAULT 'challenge'",
    );
  }
};

const ensureTopupTransactionsShape = async () => {
  const tableInfo = await all('PRAGMA table_info(topup_transactions)');

  if (!tableInfo.length) {
    return;
  }

  const schemaRow = await get(
    "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'topup_transactions'",
  );
  const schemaSql = schemaRow && schemaRow.sql ? schemaRow.sql : '';
  const hasGameUid = tableInfo.some((column) => column.name === 'game_uid');
  const hasDesiredStatuses = STATUS_VALUES.every((status) => schemaSql.includes(`'${status}'`));

  if (hasGameUid && hasDesiredStatuses) {
    return;
  }

  await run('PRAGMA foreign_keys = OFF');
  await run('BEGIN TRANSACTION');

  try {
    await run(`
      CREATE TABLE topup_transactions_uid_migration (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        order_id VARCHAR(255) NOT NULL UNIQUE,
        amount DECIMAL(15, 2) NOT NULL,
        currency VARCHAR(3) DEFAULT 'IDR',
        status TEXT NOT NULL DEFAULT 'pending'
          CHECK(status IN ('pending', 'paid', 'granting', 'success', 'failed', 'cancelled', 'needs_manual_review', 'expired')),
        payment_method VARCHAR(255),
        external_ref VARCHAR(255),
        game_uid VARCHAR(255),
        metadata TEXT,
        createdAt DATETIME NOT NULL,
        updatedAt DATETIME NOT NULL
      )
    `);

    await run(`
      INSERT INTO topup_transactions_uid_migration (
        id,
        user_id,
        order_id,
        amount,
        currency,
        status,
        payment_method,
        external_ref,
        game_uid,
        metadata,
        createdAt,
        updatedAt
      )
      SELECT
        id,
        user_id,
        order_id,
        amount,
        currency,
        CASE
          WHEN status IN ('pending', 'paid', 'granting', 'success', 'failed', 'cancelled', 'needs_manual_review', 'expired') THEN status
          ELSE 'pending'
        END,
        payment_method,
        external_ref,
        NULL,
        metadata,
        createdAt,
        updatedAt
      FROM topup_transactions
    `);

    await run('DROP TABLE topup_transactions');
    await run('ALTER TABLE topup_transactions_uid_migration RENAME TO topup_transactions');
    await run(
      'CREATE UNIQUE INDEX IF NOT EXISTS topup_transactions_order_id_unique ON topup_transactions (order_id)',
    );
    await run(
      'CREATE INDEX IF NOT EXISTS topup_transactions_user_id_status_idx ON topup_transactions (user_id, status)',
    );

    await run('COMMIT');
  } catch (error) {
    await run('ROLLBACK');
    throw error;
  } finally {
    await run('PRAGMA foreign_keys = ON');
  }
};

async function main() {
  try {
    await ensureUserColumns();
    await ensureTopupTransactionsShape();
    console.log(`UID foundation migration completed for ${dbPath}`);
  } finally {
    await closeDb();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

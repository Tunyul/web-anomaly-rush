const path = require('path');
const { Umzug, SequelizeStorage } = require('umzug');
const { sequelize } = require('../config/database');
const logger = require('../config/logger');
const config = require('../config/env');

const APP_TABLE_NAMES = Object.freeze([
  'users',
  'wallets',
  'topup_transactions',
  'grant_ledger',
  'audit_logs',
]);
const SEQUELIZE_META_TABLE = 'SequelizeMeta';
const BASELINE_MIGRATION_NAME = '20260326190000-initial-schema.js';

let migratorInstance;

const normalizeTableName = (table) => {
  if (typeof table === 'string') {
    return table;
  }

  if (table && typeof table === 'object') {
    return table.tableName || table.name || '';
  }

  return '';
};

const buildMigrationLogger = () => ({
  info: (message) => logger.info(`[migration] ${message}`),
  warn: (message) => logger.warn(`[migration] ${message}`),
  error: (message) => logger.error(`[migration] ${message}`),
  debug: (message) => logger.debug(`[migration] ${message}`),
});

const getMigrator = () => {
  if (!migratorInstance) {
    migratorInstance = new Umzug({
      migrations: {
        glob: path.join(__dirname, 'migrations/*.js'),
      },
      context: sequelize.getQueryInterface(),
      storage: new SequelizeStorage({ sequelize }),
      logger: buildMigrationLogger(),
    });
  }

  return migratorInstance;
};

const getExistingTableNames = async () => {
  const tables = await sequelize.getQueryInterface().showAllTables();
  return new Set(tables.map(normalizeTableName).filter(Boolean));
};

const getMigrationStatus = async () => {
  const migrator = getMigrator();

  return {
    executed: await migrator.executed(),
    pending: await migrator.pending(),
  };
};

const adoptExistingSchemaAsBaseline = async () => {
  const migrator = getMigrator();
  const existingTableNames = await getExistingTableNames();
  const hasAnyAppTable = APP_TABLE_NAMES.some((tableName) => existingTableNames.has(tableName));
  const hasFullBaselineSchema = APP_TABLE_NAMES.every((tableName) =>
    existingTableNames.has(tableName),
  );

  if (!hasAnyAppTable) {
    return false;
  }

  if (!hasFullBaselineSchema) {
    throw new Error(
      'Existing database has a partial legacy schema. Reset it or reconcile it manually before running migrations.',
    );
  }

  const executedMigrations = existingTableNames.has(SEQUELIZE_META_TABLE)
    ? await migrator.executed()
    : [];
  const alreadyRecorded = executedMigrations.some(
    (migration) => migration.name === BASELINE_MIGRATION_NAME,
  );

  if (alreadyRecorded) {
    return false;
  }

  await migrator.storage.logMigration({ name: BASELINE_MIGRATION_NAME });
  logger.warn(
    `Existing schema detected without migration history. Recorded ${BASELINE_MIGRATION_NAME} as baseline.`,
  );

  return true;
};

const runMigrations = async (options = {}) => {
  const migrator = getMigrator();
  const { allowLegacyBaselineAdoption = false, ...umzugOptions } = options;

  if (allowLegacyBaselineAdoption) {
    await adoptExistingSchemaAsBaseline();
  }

  return migrator.up(umzugOptions);
};

const revertMigrations = async (options = {}) => {
  if (config.env === 'production') {
    throw new Error('Database downgrades are strictly forbidden in production.');
  }

  const migrator = getMigrator();
  return migrator.down(options);
};

module.exports = {
  APP_TABLE_NAMES,
  BASELINE_MIGRATION_NAME,
  SEQUELIZE_META_TABLE,
  adoptExistingSchemaAsBaseline,
  getMigrator,
  getMigrationStatus,
  runMigrations,
  revertMigrations,
};

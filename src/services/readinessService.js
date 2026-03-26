const config = require('../config/env');
const { sequelize } = require('../models');
const { getMigrationStatus } = require('../db/migrator');
const { getRateLimitStoreStatus } = require('../config/rateLimitStore');
const { getTracingStatus } = require('../config/tracing');

const buildCheck = (status, details = {}) => ({
  status,
  ...details,
});

const hasErrors = (checks) => Object.values(checks).some((check) => check.status === 'error');

const getMonitoringCheck = () =>
  config.sentry.enabled
    ? buildCheck('ok', {
        provider: 'sentry',
        environment: config.sentry.environment,
      })
    : buildCheck('skipped', {
        provider: 'sentry',
      });

const getTracingCheck = () => {
  const status = getTracingStatus();

  if (!status.enabled) {
    return buildCheck('skipped', {
      provider: 'opentelemetry',
    });
  }

  return buildCheck('ok', {
    provider: 'opentelemetry',
    serviceName: status.serviceName,
    exporterConfigured: status.exporterConfigured,
  });
};

const getRateLimitCheck = () => {
  const status = getRateLimitStoreStatus();

  return buildCheck('ok', status);
};

const getConfigCheck = () => {
  const issues = [];

  if (config.env === 'production' && config.db.dialect !== 'postgres') {
    issues.push('Production deployments must use PostgreSQL.');
  }

  if (config.env === 'production' && !config.cors.origins.length) {
    issues.push('CORS_ORIGINS must be configured in production.');
  }

  return issues.length
    ? buildCheck('error', { issues })
    : buildCheck('ok', {
        environment: config.env,
        dbDialect: config.db.dialect,
        corsOriginsConfigured: config.cors.origins.length > 0,
      });
};

const getReadinessReport = async () => {
  const checks = {
    config: getConfigCheck(),
    monitoring: getMonitoringCheck(),
    tracing: getTracingCheck(),
    rateLimitStore: getRateLimitCheck(),
  };

  try {
    await sequelize.authenticate();
    checks.database = buildCheck('ok', {
      dialect: config.db.dialect,
    });
  } catch (error) {
    checks.database = buildCheck('error', {
      message: error.message,
    });
  }

  try {
    const { pending } = await getMigrationStatus();
    checks.migrations = pending.length
      ? buildCheck('error', {
          pending: pending.map((migration) => migration.name),
        })
      : buildCheck('ok', {
          pending: [],
        });
  } catch (error) {
    checks.migrations = buildCheck('error', {
      message: error.message,
    });
  }

  const ready = !hasErrors(checks);

  return {
    status: ready ? 'ready' : 'not_ready',
    timestamp: new Date(),
    checks,
  };
};

module.exports = {
  getReadinessReport,
};

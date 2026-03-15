const { Sequelize } = require('sequelize');
const config = require('./env');
const logger = require('./logger');

const logging = (msg) => logger.debug(msg);

const buildDialectOptions = () => {
  if (!config.db.ssl || config.db.dialect === 'sqlite') {
    return undefined;
  }

  return {
    ssl: {
      require: true,
      rejectUnauthorized: config.db.sslRejectUnauthorized,
    },
  };
};

const buildSequelize = () => {
  const commonConfig = {
    dialect: config.db.dialect,
    logging,
  };

  const dialectOptions = buildDialectOptions();

  if (dialectOptions) {
    commonConfig.dialectOptions = dialectOptions;
  }

  if (config.db.dialect === 'sqlite') {
    return new Sequelize({
      ...commonConfig,
      storage: config.db.storage,
    });
  }

  if (config.db.url) {
    return new Sequelize(config.db.url, commonConfig);
  }

  return new Sequelize(
    config.db.database,
    config.db.username,
    config.db.password,
    {
      ...commonConfig,
      host: config.db.host || '127.0.0.1',
      port: config.db.port,
    }
  );
};

const sequelize = buildSequelize();

module.exports = { sequelize };

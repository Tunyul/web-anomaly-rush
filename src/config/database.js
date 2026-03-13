const { Sequelize } = require('sequelize');
const config = require('./env');
const logger = require('./logger');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: config.db.storage,
  logging: (msg) => logger.debug(msg),
});

module.exports = { sequelize };

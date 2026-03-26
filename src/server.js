require('./instrument');

const config = require('./config/env');
const logger = require('./config/logger');
const { flushMonitoring } = require('./config/monitoring');
const app = require('./app');
const { sequelize } = require('./models');

const normalizeTableName = (table) => {
  if (typeof table === 'string') {
    return table;
  }

  if (table && typeof table === 'object') {
    return table.tableName || table.name || '';
  }

  return '';
};

const ensureDevelopmentSchema = async () => {
  if (config.env !== 'development') {
    return;
  }

  const queryInterface = sequelize.getQueryInterface();
  const existingTables = await queryInterface.showAllTables();
  const existingTableNames = new Set(existingTables.map(normalizeTableName).filter(Boolean));
  const requiredTableNames = Object.values(sequelize.models)
    .map((model) => normalizeTableName(model.getTableName()))
    .filter(Boolean);
  const missingTables = requiredTableNames.filter(
    (tableName) => !existingTableNames.has(tableName),
  );

  if (!missingTables.length) {
    logger.info('Database schema ready for development.');
    return;
  }

  logger.warn(
    `Missing development tables detected: ${missingTables.join(', ')}. Running safe sync().`,
  );
  await sequelize.sync();
  logger.info('Development schema sync completed.');
};

async function startServer() {
  try {
    // Test Database Connection
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');

    await ensureDevelopmentSchema();

    const server = app.listen(config.port, () => {
      logger.info(`Server running in ${config.env} mode on port ${config.port}`);
    });

    // Graceful Shutdown
    const exitHandler = async (exitCode = 1) => {
      await flushMonitoring();

      if (server) {
        server.close(() => {
          logger.info('Server closed');
          process.exit(exitCode);
        });
      } else {
        process.exit(exitCode);
      }
    };

    const unexpectedErrorHandler = async (error) => {
      logger.error('Unexpected error:', error);
      await exitHandler(1);
    };

    process.on('uncaughtException', (error) => {
      void unexpectedErrorHandler(error);
    });
    process.on('unhandledRejection', (error) => {
      void unexpectedErrorHandler(error);
    });

    process.on('SIGTERM', () => {
      logger.info('SIGTERM received');
      void exitHandler(0);
    });
  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
}

startServer();

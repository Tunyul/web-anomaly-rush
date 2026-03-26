require('./instrument');

const config = require('./config/env');
const logger = require('./config/logger');
const { flushMonitoring } = require('./config/monitoring');
const { runMigrations } = require('./db/migrator');
const app = require('./app');
const { sequelize } = require('./models');

const ensureDevelopmentSchema = async () => {
  if (config.env !== 'development') {
    return;
  }

  const executed = await runMigrations({ allowLegacyBaselineAdoption: true });

  if (!executed.length) {
    logger.info('Database schema ready for development.');
    return;
  }

  logger.info(`Development migrations applied: ${executed.map((item) => item.name).join(', ')}`);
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

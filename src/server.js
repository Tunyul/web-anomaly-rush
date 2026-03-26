const config = require('./config/env');
const logger = require('./config/logger');
const { flushMonitoring } = require('./config/monitoring');
const { closeRateLimitStore, connectRateLimitStore } = require('./config/rateLimitStore');
const { runMigrations } = require('./db/migrator');
const { shutdownInstrumentation } = require('./instrument');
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
  let server;
  let shuttingDown = false;

  try {
    // Test Database Connection
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');

    await ensureDevelopmentSchema();
    await connectRateLimitStore();

    server = app.listen(config.port, () => {
      logger.info(`Server running in ${config.env} mode on port ${config.port}`);
    });

    // Graceful Shutdown
    const exitHandler = async (exitCode = 1) => {
      if (shuttingDown) {
        return;
      }

      shuttingDown = true;

      try {
        await flushMonitoring();
      } catch (error) {
        logger.error('Failed to flush monitoring during shutdown.', {
          message: error.message,
        });
      }

      if (server) {
        await new Promise((resolve) => {
          server.close(() => {
            logger.info('Server closed');
            resolve();
          });
        });
      }

      try {
        await closeRateLimitStore();
      } catch (error) {
        logger.error('Failed to close rate-limit store during shutdown.', {
          message: error.message,
        });
      }

      try {
        await sequelize.close();
      } catch (error) {
        logger.error('Failed to close database connection during shutdown.', {
          message: error.message,
        });
      }

      try {
        await shutdownInstrumentation();
      } catch (error) {
        logger.error('Failed to shutdown instrumentation cleanly.', {
          message: error.message,
        });
      }

      process.exit(exitCode);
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
    process.on('SIGINT', () => {
      logger.info('SIGINT received');
      void exitHandler(0);
    });
  } catch (error) {
    logger.error('Unable to start service:', error);
    process.exit(1);
  }
}

startServer();

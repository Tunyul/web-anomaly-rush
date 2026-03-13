const config = require('./config/env');
const logger = require('./config/logger');
const app = require('./app');
const { sequelize } = require('./models');

async function startServer() {
  try {
    // Test Database Connection
    await sequelize.authenticate();
    logger.info('Database connection has been established successfully.');

    // Sync Database (in development)
    if (config.env === 'development') {
      // Note: Using sync({ alter: true }) might cause issues with SQLite if tables exist.
      // Keeping it disabled as per previous configuration logic.
      logger.info('Database synced (Skipped to prevent SQLite lock).');
    }

    const server = app.listen(config.port, () => {
      logger.info(`Server running in ${config.env} mode on port ${config.port}`);
    });

    // Graceful Shutdown
    const exitHandler = () => {
      if (server) {
        server.close(() => {
          logger.info('Server closed');
          process.exit(1);
        });
      } else {
        process.exit(1);
      }
    };

    const unexpectedErrorHandler = (error) => {
      logger.error('Unexpected error:', error);
      exitHandler();
    };

    process.on('uncaughtException', unexpectedErrorHandler);
    process.on('unhandledRejection', unexpectedErrorHandler);

    process.on('SIGTERM', () => {
      logger.info('SIGTERM received');
      if (server) {
        server.close();
      }
    });

  } catch (error) {
    logger.error('Unable to connect to the database:', error);
    process.exit(1);
  }
}

startServer();

const { initMonitoring } = require('./config/monitoring');
const logger = require('./config/logger');
const { initTracing, shutdownTracing } = require('./config/tracing');

void initTracing().catch((error) => {
  logger.error('Failed to initialize tracing.', {
    message: error.message,
  });
});
initMonitoring();

module.exports = {
  shutdownInstrumentation: shutdownTracing,
};

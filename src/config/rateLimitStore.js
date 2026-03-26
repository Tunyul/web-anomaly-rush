const { createClient } = require('redis');
const { RedisStore } = require('rate-limit-redis');
const config = require('./env');
const logger = require('./logger');

let redisClient;
let connectPromise;

const isRedisRateLimitEnabled = () => config.redis.enabled && Boolean(config.redis.url);

const getRedisClient = () => {
  if (!isRedisRateLimitEnabled()) {
    return null;
  }

  if (!redisClient) {
    redisClient = createClient({
      url: config.redis.url,
    });

    redisClient.on('error', (error) => {
      logger.error('Redis rate-limit client error', {
        message: error.message,
      });
    });
  }

  return redisClient;
};

const buildRateLimitStore = (namespace) => {
  if (!isRedisRateLimitEnabled()) {
    return undefined;
  }

  const client = getRedisClient();

  return new RedisStore({
    prefix: `${config.redis.keyPrefix}${namespace}:`,
    sendCommand: (...args) => client.sendCommand(args),
  });
};

const connectRateLimitStore = async () => {
  if (!isRedisRateLimitEnabled()) {
    return false;
  }

  const client = getRedisClient();

  if (client.isOpen) {
    return true;
  }

  if (!connectPromise) {
    connectPromise = client
      .connect()
      .then(() => {
        logger.info('Redis rate-limit store connected.');
        return true;
      })
      .catch((error) => {
        connectPromise = null;
        throw error;
      });
  }

  return connectPromise;
};

const closeRateLimitStore = async () => {
  if (!redisClient || !redisClient.isOpen) {
    return;
  }

  await redisClient.quit();
};

const getRateLimitStoreStatus = () => {
  if (!isRedisRateLimitEnabled()) {
    return {
      mode: 'memory',
      connected: true,
      enabled: false,
    };
  }

  return {
    mode: 'redis',
    connected: Boolean(redisClient?.isOpen),
    enabled: true,
  };
};

module.exports = {
  buildRateLimitStore,
  closeRateLimitStore,
  connectRateLimitStore,
  getRateLimitStoreStatus,
  isRedisRateLimitEnabled,
};

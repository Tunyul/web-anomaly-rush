const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const cookieParser = require('cookie-parser');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('node:fs/promises');
const i18next = require('./config/i18n');
const i18nextMiddleware = require('i18next-http-middleware');
const livereload = require('livereload');

const config = require('./config/env');
const logger = require('./config/logger');
const { setupMonitoringErrorHandler } = require('./config/monitoring');
const { buildRateLimitStore } = require('./config/rateLimitStore');
const errorHandler = require('./middleware/errorHandler');
const { attachRequestContext } = require('./middleware/requestContext');
const { registerOpenApi } = require('./config/openapi');
const { getReadinessReport } = require('./services/readinessService');

// LiveReload middleware (must be before routes)
let liveReloadMiddleware = null;
if (config.env === 'development') {
  const connectLivereload = require('connect-livereload');
  liveReloadMiddleware = connectLivereload({ port: 35729 });
}

// Routes
const authRoutes = require('./routes/authRoutes');
const topupRoutes = require('./routes/topupRoutes');
const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');

// Mock launch scope data for info pages
const launchScopeData = {
  launchScope: {
    primaryMarket: 'id',
    activeMarkets: ['id'],
    currencies: ['IDR'],
    paymentMethods: ['card', 'apple_pay', 'google_pay', 'bank_transfer'],
    games: ['anomaly_rush'],
    guestCheckoutEnabled: false,
    uidVerificationRequired: true,
    legalStatus: 'active',
    ownerDecisionPending: false,
    supportChannel: 'email',
    supportHours: config.supportHours || '24/7',
    supportEmail: config.supportEmail || 'support@anomalyrush.com',
  },
};

const app = express();

// Trust the first proxy hop to ensure rate limiters correctly identify client IPs instead of the reverse proxy's IP
app.set('trust proxy', 1);

const publicDir = path.join(__dirname, '../public');

const pageRoutes = new Map([
  ['/', 'index.html'],
  ['/jalur', 'index.html'],
  ['/anomali', 'index.html'],
  ['/sorotan', 'index.html'],
  ['/update', 'update.html'],
  ['/login', 'login.html'],
  ['/topup', 'topup.html'],
  ['/dashboard', 'dashboard.html'],
  ['/orders', 'orders.html'],
  ['/admin', 'admin.html'],
  ['/mock-checkout', 'mock-checkout.html'],
  ['/terms', 'terms.html'],
  ['/privacy', 'privacy.html'],
  ['/refund', 'refund.html'],
  ['/help', 'help.html'],
  ['/support', 'support.html'],
]);

const legacyPageRedirects = new Map([
  ['/index.html', '/'],
  ['/login.html', '/login'],
  ['/topup.html', '/topup'],
  ['/dashboard.html', '/dashboard'],
  ['/orders.html', '/orders'],
  ['/admin.html', '/admin'],
  ['/mock-checkout.html', '/mock-checkout'],
  ['/help.html', '/help'],
  ['/support.html', '/support'],
  ['/terms.html', '/terms'],
  ['/privacy.html', '/privacy'],
  ['/refund.html', '/refund'],
]);

const getQueryString = (req) => {
  const queryIndex = req.originalUrl.indexOf('?');
  return queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
};

const buildHelmetOptions = () => {
  if (config.env !== 'production') {
    return {
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    };
  }

  return {
    crossOriginEmbedderPolicy: false,
    strictTransportSecurity: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        baseUri: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'self'"],
        formAction: ["'self'"],
        scriptSrc: ["'self'", 'https://unpkg.com'],
        scriptSrcAttr: ["'none'"],
        styleSrc: [
          "'self'",
          "'unsafe-inline'",
          'https://fonts.googleapis.com',
          'https://cdnjs.cloudflare.com',
          'https://cdn.jsdelivr.net',
        ],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'https://cdnjs.cloudflare.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'https:'],
        connectSrc: ["'self'", 'https://api.airwallex.com', 'https://api-demo.airwallex.com'],
        upgradeInsecureRequests: [],
      },
    },
  };
};

const normalizeOrigin = (value) => {
  if (!value) {
    return '';
  }

  try {
    return new URL(String(value).trim()).origin.toLowerCase();
  } catch {
    return '';
  }
};

const buildRequestOrigin = (req) => {
  const host = req.get('host');

  if (!host) {
    return '';
  }

  return normalizeOrigin(`${req.protocol}://${host}`);
};

const buildCorsOptions = (req) => {
  const configuredOrigins = new Set(
    [config.appBaseUrl, ...config.cors.origins].map(normalizeOrigin).filter(Boolean),
  );
  const requestOrigin = buildRequestOrigin(req);

  if (requestOrigin) {
    configuredOrigins.add(requestOrigin);
  }

  const allowAnyOrigin = config.env !== 'production' && configuredOrigins.size === 0;

  return {
    origin(origin, callback) {
      if (!origin || allowAnyOrigin) {
        callback(null, true);
        return;
      }

      if (configuredOrigins.has(normalizeOrigin(origin))) {
        callback(null, true);
        return;
      }

      callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
  };
};

const formatHostForUrl = (hostname) => {
  const normalizedHost = String(hostname || '127.0.0.1').trim();

  if (!normalizedHost) {
    return '127.0.0.1';
  }

  return normalizedHost.includes(':') && !normalizedHost.startsWith('[')
    ? `[${normalizedHost}]`
    : normalizedHost;
};

// Security Middleware
app.use(helmet(buildHelmetOptions()));
app.use((req, res, next) => {
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  next();
});
app.use((req, res, next) => {
  cors(buildCorsOptions(req))(req, res, next);
});
app.use(compression());
app.use(attachRequestContext);
app.use(cookieParser());
app.use(
  express.json({
    verify: (req, res, buffer) => {
      if (req.originalUrl === '/api/v1/topup/webhook') {
        req.rawBody = buffer.toString('utf8');
      }
    },
  }),
);

// I18n Middleware
app.use(i18nextMiddleware.handle(i18next));

// LiveReload (before routes)
if (liveReloadMiddleware) {
  app.use(liveReloadMiddleware);
}

// Normalize locale requests for browser clients (e.g., en-US to en)
app.get('/locales/:lng/:file', (req, res, next) => {
  const { lng, file } = req.params;
  if (lng.includes('-')) {
    const shortLng = lng.split('-')[0];
    return res.redirect(301, `/locales/${shortLng}/${file}`);
  }
  next();
});

// Clean page URLs
app.use((req, res, next) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    next();
    return;
  }

  if (req.path.length > 1 && req.path.endsWith('/')) {
    const normalizedPath = req.path.replace(/\/+$/, '');

    if (pageRoutes.has(normalizedPath) || legacyPageRedirects.has(normalizedPath)) {
      res.redirect(301, `${normalizedPath}${getQueryString(req)}`);
      return;
    }
  }

  next();
});

legacyPageRedirects.forEach((targetPath, legacyPath) => {
  app.get(legacyPath, (req, res) => {
    res.redirect(301, `${targetPath}${getQueryString(req)}`);
  });
});

pageRoutes.forEach((fileName, routePath) => {
  app.get(routePath, (req, res) => {
    const filePath = path.join(publicDir, fileName);
    if (config.env === 'development') {
      const fs = require('node:fs');
      let html = fs.readFileSync(filePath, 'utf8');
      if (html.includes('</body>')) {
        html = html.replace(
          '</body>',
          '<script src="http://localhost:35729/livereload.js?snipver=1"></script></body>',
        );
      }
      return res.send(html);
    }
    res.sendFile(filePath);
  });
});

app.get('/orders/:id', (req, res) => {
  const filePath = path.join(publicDir, 'order-detail.html');
  if (config.env === 'development') {
    const fs = require('node:fs');
    let html = fs.readFileSync(filePath, 'utf8');
    if (html.includes('</body>')) {
      html = html.replace(
        '</body>',
        '<script src="http://localhost:35729/livereload.js?snipver=1"></script></body>',
      );
    }
    return res.send(html);
  }
  res.sendFile(filePath);
});

// LiveReload server for development
if (config.env === 'development') {
  const liveReloadServer = livereload.createServer({
    port: 35729,
    exts: ['html', 'css', 'js', 'png', 'jpg', 'jpeg', 'svg'],
  });

  liveReloadServer.watch(path.join(__dirname, '../public'));
}

// Static Files
app.use(express.static(publicDir));

// Clean URL routes for info pages (serve .html files without extension)
app.get('/update', (req, res) => {
  res.sendFile(path.join(publicDir, 'update.html'));
});

// Logging
if (config.env !== 'test') {
  morgan.token('request-id', (req) => req.requestId || '-');
  app.use(
    morgan(
      ':request-id :remote-addr - :remote-user [:date[clf]] ":method :url HTTP/:http-version" :status :res[content-length] ":referrer" ":user-agent"',
      {
        stream: {
          write: (message) => logger.info(message.trim()),
        },
      },
    ),
  );
}

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  store: buildRateLimitStore('api'),
});
app.use('/api', limiter); // Apply only to API routes

app.use('/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Pragma', 'no-cache');
  next();
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: config.env === 'production' ? 10 : 150,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Authentication temporarily unavailable.',
    code: 'AUTH_RATE_LIMITED',
  },
  store: buildRateLimitStore('auth'),
});

const refreshLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: config.env === 'production' ? 30 : 300, // More lenient than login
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many session refresh attempts.',
    code: 'AUTH_REFRESH_RATE_LIMITED',
  },
  store: buildRateLimitStore('auth_refresh'),
});

app.use('/api/v1/auth/refresh', refreshLimiter);
app.use('/api/v1/auth/login', authLimiter);
app.use('/api/v1/auth/register', authLimiter);

// Health Check
/**
 * @openapi
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Check service health
 *     responses:
 *       200:
 *         description: Health check succeeded
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/HealthResponse'
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: config.env,
    version: require('../package.json').version,
  });
});

/**
 * @openapi
 * /ready:
 *   get:
 *     tags: [Health]
 *     summary: Check service readiness
 *     responses:
 *       200:
 *         description: Service is ready
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReadinessResponse'
 *       503:
 *         description: Service is not ready
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ReadinessResponse'
 */
app.get('/ready', async (req, res, next) => {
  try {
    const readiness = await getReadinessReport();
    res.status(readiness.status === 'ready' ? 200 : 503).json(readiness);
  } catch (error) {
    next(error);
  }
});

registerOpenApi(app);

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/topup', topupRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/admin', adminRoutes);

// Public endpoints
app.get('/api/v1/public/launch-scope', (req, res) => {
  res.json(launchScopeData);
});

setupMonitoringErrorHandler(app);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;

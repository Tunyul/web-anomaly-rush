const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
const i18next = require('./config/i18n');
const i18nextMiddleware = require('i18next-http-middleware');

const config = require('./config/env');
const logger = require('./config/logger');
const errorHandler = require('./middleware/errorHandler');
const { registerOpenApi } = require('./config/openapi');

// Routes
const authRoutes = require('./routes/authRoutes');
const topupRoutes = require('./routes/topupRoutes');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP for development
}));
app.use(cors());
app.use(express.json({
  verify: (req, res, buffer) => {
    if (req.originalUrl === '/api/v1/topup/webhook') {
      req.rawBody = buffer.toString('utf8');
    }
  },
}));

// I18n Middleware
app.use(i18nextMiddleware.handle(i18next));

// Static Files
app.use(express.static(path.join(__dirname, '../public')));

// Logging
if (config.env !== 'test') {
  app.use(morgan('combined', { stream: { write: (message) => logger.info(message.trim()) } }));
}

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter); // Apply only to API routes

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
  res.status(200).json({ status: 'ok', timestamp: new Date() });
});

registerOpenApi(app);

// API Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/topup', topupRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/products', productRoutes);

// 404 Handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;

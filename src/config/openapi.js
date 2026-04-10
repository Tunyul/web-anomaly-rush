const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');
const config = require('./env');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Web Anomaly Rush API',
      version: '1.6.0-beta.5',
      description:
        'API docs for auth, Game UID verification, top-up flow, and supporting endpoints.',
    },
    servers: [
      {
        url: config.appBaseUrl,
        description: `${config.env} server`,
      },
    ],
    tags: [
      { name: 'Health', description: 'Service health check' },
      { name: 'Public', description: 'Public launch-scope and site support metadata' },
      { name: 'Auth', description: 'Authentication endpoints' },
      { name: 'Users', description: 'User profile, wallet, Game UID, and transactions' },
      { name: 'Topup', description: 'Top-up order, webhook, and development simulator' },
      { name: 'Products', description: 'Top-up catalog' },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        ErrorResponse: {
          type: 'object',
          properties: {
            error: {
              type: 'string',
            },
            code: {
              type: 'string',
              nullable: true,
            },
            requestId: {
              type: 'string',
              description: 'Safe request identifier for support and log correlation.',
              nullable: true,
            },
          },
        },
        ValidationErrorResponse: {
          type: 'object',
          properties: {
            errors: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  msg: { type: 'string' },
                  path: { type: 'string' },
                  location: { type: 'string' },
                },
              },
            },
            requestId: {
              type: 'string',
              description: 'Safe request identifier for support and log correlation.',
              nullable: true,
            },
          },
        },
        AuthUser: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            username: { type: 'string', example: 'ranger_01' },
            email: { type: 'string', example: 'ranger@example.com' },
            role: { type: 'string', example: 'user' },
          },
        },
        AuthTokens: {
          type: 'object',
          properties: {
            accessToken: { type: 'string' },
          },
        },
        AuthSessionState: {
          type: 'object',
          properties: {
            remembered: { type: 'boolean', example: true },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['email', 'username', 'password'],
          properties: {
            email: { type: 'string', format: 'email' },
            username: { type: 'string', minLength: 3 },
            password: { type: 'string', minLength: 6 },
            rememberMe: { type: 'boolean', example: false },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['identifier', 'password'],
          properties: {
            identifier: { type: 'string', example: 'ranger_01' },
            password: { type: 'string', example: 'password123' },
            rememberMe: { type: 'boolean', example: true },
          },
        },
        AuthSuccessResponse: {
          type: 'object',
          properties: {
            message: { type: 'string' },
            user: {
              $ref: '#/components/schemas/AuthUser',
            },
            accessToken: { type: 'string' },
            session: {
              $ref: '#/components/schemas/AuthSessionState',
            },
          },
        },
        MessageResponse: {
          type: 'object',
          properties: {
            message: { type: 'string' },
          },
        },
        GameUidPlayerSummary: {
          type: 'object',
          properties: {
            player_name: { type: 'string', example: 'Ranger-ABCD' },
            game_uid: { type: 'string', example: 'AR123456' },
            region: { type: 'string', example: 'SEA' },
            level: { type: 'integer', example: 27 },
          },
        },
        GameUidChallenge: {
          type: 'object',
          properties: {
            game_uid: { type: 'string', example: 'AR123456' },
            challenge_token: { type: 'string', example: 'stub_1234567890abcdef12345678' },
            challenge_code: { type: 'string', example: 'AR-12AB34' },
            instructions: { type: 'string' },
            player_summary: {
              $ref: '#/components/schemas/GameUidPlayerSummary',
            },
          },
        },
        GameUidStatusResponse: {
          type: 'object',
          properties: {
            game_uid: { type: 'string', nullable: true, example: 'AR123456' },
            linked: { type: 'boolean', example: true },
            verified: { type: 'boolean', example: false },
            verified_at: { type: 'string', format: 'date-time', nullable: true },
            link_method: { type: 'string', nullable: true, example: 'challenge' },
            topup_locked: { type: 'boolean', example: true },
            player_summary: {
              allOf: [{ $ref: '#/components/schemas/GameUidPlayerSummary' }],
              nullable: true,
            },
            challenge: {
              allOf: [{ $ref: '#/components/schemas/GameUidChallenge' }],
              nullable: true,
            },
          },
        },
        LinkGameUidRequest: {
          type: 'object',
          required: ['game_uid'],
          properties: {
            game_uid: { type: 'string', example: 'AR123456' },
          },
        },
        VerifyGameUidRequest: {
          type: 'object',
          required: ['challenge_token'],
          properties: {
            challenge_token: { type: 'string', example: 'stub_1234567890abcdef12345678' },
          },
        },
        WalletResponse: {
          type: 'object',
          properties: {
            balance: { type: 'number', example: 0 },
            gems: { type: 'integer', example: 0 },
            currency: { type: 'string', example: 'IDR' },
          },
        },
        TransactionResponse: {
          type: 'object',
          properties: {
            order_id: { type: 'string', example: 'TOPUP-1710000000000-1' },
            status: { type: 'string', example: 'success' },
            order_state: { type: 'string', nullable: true, example: 'success' },
            amount: { type: 'number', example: 15000 },
            currency: { type: 'string', example: 'IDR' },
            payment_method: { type: 'string', example: 'card' },
            external_ref: { type: 'string', nullable: true },
            game_uid: { type: 'string', nullable: true, example: 'AR123456' },
            product_id: { type: 'string', nullable: true, example: 'gems_small' },
            product_name: { type: 'string', nullable: true, example: 'Gems Small Pack' },
            granted_amount: { type: 'number', example: 100 },
            requested_grant_amount: { type: 'number', example: 100 },
            grant_type: { type: 'string', example: 'gems' },
            grant_status: { type: 'string', nullable: true, example: 'success' },
            grant_reference: { type: 'string', nullable: true, example: 'grant_123' },
            payment_state: { type: 'string', nullable: true, example: 'paid' },
            payment_provider: { type: 'string', nullable: true, example: 'airwallex' },
            payment_provider_status: { type: 'string', nullable: true, example: 'SUCCESS' },
            payment_provider_event: {
              type: 'string',
              nullable: true,
              example: 'payment_intent.succeeded',
            },
            payment_status_detail: {
              type: 'object',
              nullable: true,
              properties: {
                provider_status: { type: 'string', example: 'SUCCESS' },
                normalized_status: { type: 'string', nullable: true, example: 'success' },
                payment_state: { type: 'string', nullable: true, example: 'paid' },
                order_state: { type: 'string', nullable: true, example: 'success' },
                grants_allowed: { type: 'boolean', example: true },
                is_terminal_provider_state: { type: 'boolean', example: false },
                settlement_path: {
                  type: 'array',
                  items: { type: 'string' },
                  example: ['paid', 'granting', 'success'],
                },
              },
            },
            catalog_version: { type: 'string', nullable: true, example: '1.6.0-beta.3-t03' },
            product_category: { type: 'string', nullable: true, example: 'gems' },
            bonus_policy: {
              type: 'object',
              nullable: true,
              properties: {
                label: { type: 'string', nullable: true, example: 'Quick Start' },
                live_bonus: { type: 'number', example: 0 },
                first_purchase_bonus: { type: 'number', example: 0 },
                applies_once_per_account: { type: 'boolean', example: false },
                first_purchase_enabled: { type: 'boolean', example: false },
                publication_state: { type: 'string', example: 'live' },
                summary: { type: 'string' },
              },
            },
            grant_breakdown: {
              type: 'object',
              nullable: true,
              properties: {
                coins: { type: 'number', example: 0 },
                gems: { type: 'number', example: 100 },
                powerups: {
                  type: 'object',
                  additionalProperties: { type: 'number' },
                  example: {},
                },
                summary: { type: 'string', example: '100 gems' },
              },
            },
            created_at: { type: 'string', format: 'date-time' },
            updated_at: { type: 'string', format: 'date-time' },
            settled_at: { type: 'string', format: 'date-time', nullable: true },
          },
        },
        ProductResponse: {
          type: 'object',
          properties: {
            id: { type: 'string', example: 'gems_small' },
            name: { type: 'string', example: 'Gems Small Pack' },
            amount: { type: 'integer', example: 100 },
            price: { type: 'number', example: 15000 },
            currency: { type: 'string', example: 'IDR' },
            icon_class: { type: 'string', example: 'fa-solid fa-gem' },
            bonus: { type: 'string', nullable: true, example: null },
            catalog_version: { type: 'string', example: '1.6.0-beta.3-t03' },
            live: { type: 'boolean', example: true },
            roadmap: { type: 'boolean', example: false },
            category: {
              type: 'string',
              enum: ['gems', 'bundle'],
              example: 'gems',
            },
            pricing: {
              type: 'object',
              properties: {
                amount: { type: 'number', example: 15000 },
                display_amount: { type: 'number', example: 15000 },
                currency: { type: 'string', example: 'IDR' },
                settlement_currency: { type: 'string', example: 'IDR' },
                pricing_model: { type: 'string', example: 'fixed_phase_1' },
                zero_decimal: { type: 'boolean', example: true },
                locale: { type: 'string', example: 'id-ID' },
                active_currencies: { type: 'array', items: { type: 'string' } },
              },
            },
            grant: {
              type: 'object',
              properties: {
                type: { type: 'string', example: 'gems' },
                engine_sku: { type: 'string', example: 'gems_small' },
                requested_amount: { type: 'number', example: 100 },
                base_amount: { type: 'number', example: 100 },
                live_bonus: { type: 'number', example: 0 },
                live_total_amount: { type: 'number', example: 100 },
                first_purchase_bonus: { type: 'number', example: 0 },
                first_purchase_total_amount: { type: 'number', example: 100 },
                first_purchase_enabled: { type: 'boolean', example: false },
                unit_label: { type: 'string', example: 'gems' },
                coins: { type: 'number', example: 0 },
                gems: { type: 'number', example: 100 },
                powerups: {
                  type: 'object',
                  additionalProperties: { type: 'number' },
                  example: {},
                },
                summary: { type: 'string', example: '100 gems' },
              },
            },
            bonus_policy: {
              type: 'object',
              properties: {
                label: { type: 'string', nullable: true, example: 'Quick Start' },
                live_bonus: { type: 'number', example: 0 },
                first_purchase_bonus: { type: 'number', example: 0 },
                applies_once_per_account: { type: 'boolean', example: false },
                first_purchase_enabled: { type: 'boolean', example: false },
                publication_state: { type: 'string', example: 'live' },
                summary: { type: 'string' },
              },
            },
            checkout_policy: {
              type: 'object',
              properties: {
                payment_provider: { type: 'string', example: 'airwallex' },
                supported_payment_methods: { type: 'array', items: { type: 'string' } },
                supported_currencies: { type: 'array', items: { type: 'string' } },
                requires_verified_game_uid: { type: 'boolean', example: true },
                guest_checkout_enabled: { type: 'boolean', example: false },
                order_enabled: { type: 'boolean', example: true },
              },
            },
          },
        },
        CreateOrderRequest: {
          type: 'object',
          required: ['product_id'],
          properties: {
            product_id: { type: 'string', example: 'gems_small' },
            payment_method: {
              type: 'string',
              enum: ['card', 'apple_pay', 'google_pay', 'bank_transfer'],
              example: 'card',
            },
          },
        },
        CreateOrderResponse: {
          type: 'object',
          properties: {
            order_id: { type: 'string', example: 'TOPUP-1710000000000-1' },
            amount: { type: 'number', example: 15000 },
            currency: { type: 'string', example: 'IDR' },
            payment_url: { type: 'string', example: 'https://checkout-demo.airwallex.com/...' },
            status: { type: 'string', example: 'created' },
            order_state: { type: 'string', example: 'created' },
            transaction_status: { type: 'string', example: 'pending' },
            payment_state: { type: 'string', example: 'pending' },
            provider: { type: 'string', example: 'airwallex' },
            game_uid: { type: 'string', example: 'AR123456' },
            mock_mode: { type: 'boolean', example: true },
            product_id: { type: 'string', example: 'gems_small' },
            product_name: { type: 'string', example: 'Gems Small Pack' },
            catalog_version: { type: 'string', example: '1.6.0-beta.3-t03' },
            bonus_policy: {
              $ref: '#/components/schemas/ProductResponse/properties/bonus_policy',
            },
            grant: { $ref: '#/components/schemas/ProductResponse/properties/grant' },
            tracking_url: { type: 'string', example: '/orders/TOPUP-1710000000000-1' },
          },
        },
        LaunchScope: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              example: 'phase_1_draft_ready_for_owner_review',
            },
            ownerDecisionPending: {
              type: 'boolean',
              example: true,
            },
            primaryMarket: {
              type: 'string',
              example: '',
            },
            activeMarkets: {
              type: 'array',
              items: { type: 'string' },
            },
            currencies: {
              type: 'array',
              items: { type: 'string' },
            },
            paymentMethods: {
              type: 'array',
              items: { type: 'string' },
            },
            games: {
              type: 'array',
              items: { type: 'string' },
            },
            guestCheckoutEnabled: {
              type: 'boolean',
              example: false,
            },
            uidVerificationRequired: {
              type: 'boolean',
              example: true,
            },
            legalStatus: {
              type: 'string',
              example: 'phase_1_draft_ready_for_owner_review',
            },
            supportEmail: {
              type: 'string',
              example: '',
            },
            supportChannel: {
              type: 'string',
              example: 'Contact pending publication',
            },
            supportHours: {
              type: 'string',
              example: 'Hours published after owner approval',
            },
          },
        },
        LaunchScopeResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            generatedAt: { type: 'string', format: 'date-time' },
            launchScope: {
              $ref: '#/components/schemas/LaunchScope',
            },
          },
        },
        SimulateSuccessRequest: {
          type: 'object',
          required: ['order_id'],
          properties: {
            order_id: { type: 'string', example: 'TOPUP-1710000000000-1' },
          },
        },
        SimulateSuccessResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            order_id: { type: 'string', example: 'TOPUP-1710000000000-1' },
          },
        },
        WebhookPayload: {
          type: 'object',
          properties: {
            reference_id: { type: 'string', example: 'TOPUP-1710000000000-1' },
            status: { type: 'string', example: 'SUCCESS' },
            amount: { type: 'number', example: 50000 },
            transaction_id: { type: 'string', example: 'gw-ref-1' },
          },
        },
        WebhookResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            state: { type: 'string', example: 'success' },
          },
        },
        HealthResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            timestamp: { type: 'string', format: 'date-time' },
          },
        },
        ReadinessCheck: {
          type: 'object',
          required: ['status'],
          properties: {
            status: {
              type: 'string',
              enum: ['ok', 'error', 'skipped'],
            },
          },
          additionalProperties: true,
        },
        ReadinessChecks: {
          type: 'object',
          additionalProperties: {
            $ref: '#/components/schemas/ReadinessCheck',
          },
        },
        ReadinessResponse: {
          type: 'object',
          properties: {
            status: {
              type: 'string',
              enum: ['ready', 'not_ready'],
            },
            timestamp: { type: 'string', format: 'date-time' },
            checks: {
              $ref: '#/components/schemas/ReadinessChecks',
            },
          },
        },
      },
    },
  },
  apis: [path.join(__dirname, '../app.js'), path.join(__dirname, '../routes/*.js')],
};

let openApiSpec;

const isUrlParseDeprecationWarning = (warning, type, code) => {
  const warningCode =
    code ||
    (warning && typeof warning === 'object' && 'code' in warning ? warning.code : undefined);
  const message =
    typeof warning === 'string'
      ? warning
      : warning && typeof warning === 'object' && 'message' in warning
        ? warning.message
        : '';

  return (
    warningCode === 'DEP0169' ||
    (type === 'DeprecationWarning' && String(message).includes('`url.parse()` behavior'))
  );
};

const buildOpenApiSpec = () => {
  const originalEmitWarning = process.emitWarning;

  process.emitWarning = function patchedEmitWarning(warning, type, code, ...rest) {
    if (isUrlParseDeprecationWarning(warning, type, code)) {
      return;
    }

    return originalEmitWarning.call(this, warning, type, code, ...rest);
  };

  try {
    return swaggerJsdoc(options);
  } finally {
    process.emitWarning = originalEmitWarning;
  }
};

const getOpenApiSpec = () => {
  if (!openApiSpec) {
    openApiSpec = buildOpenApiSpec();
  }

  return openApiSpec;
};

const registerOpenApi = (app) => {
  app.get('/api-docs.json', (req, res) => {
    res.json(getOpenApiSpec());
  });

  const renderOpenApiUi = (req, res, next) =>
    swaggerUi.setup(getOpenApiSpec(), {
      explorer: true,
      customSiteTitle: 'Web Anomaly Rush API Docs',
    })(req, res, next);

  app.use('/api-docs', swaggerUi.serve);
  app.get('/api-docs', renderOpenApiUi);
  app.get('/api-docs/', renderOpenApiUi);
};

module.exports = {
  getOpenApiSpec,
  registerOpenApi,
};

const express = require('express');
const router = express.Router();
const topupController = require('../controllers/topupController');
const { verifyToken } = require('../middleware/auth');
const { topupCreateOrderValidation, topupSimulateValidation } = require('../middleware/validation');
const { getPublishedCatalog } = require('../utils/catalogPolicy');

// Endpoint untuk User membuat order (Butuh Login)
/**
 * @openapi
 * /api/v1/topup/create-order:
 *   post:
 *     tags: [Topup]
 *     summary: Create a top-up order for a verified Game UID
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateOrderRequest'
 *     responses:
 *       201:
 *         description: Order created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/CreateOrderResponse'
 *       400:
 *         description: Invalid product or request
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Verified Game UID required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/create-order', verifyToken, topupCreateOrderValidation, topupController.createOrder);

// Endpoint untuk simulasi pembayaran di development
/**
 * @openapi
 * /api/v1/topup/dev/simulate-success:
 *   post:
 *     tags: [Topup]
 *     summary: Simulate a successful payment in development mode
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SimulateSuccessRequest'
 *     responses:
 *       200:
 *         description: Simulation succeeded
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SimulateSuccessResponse'
 *       404:
 *         description: Simulation unavailable
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post(
  '/dev/simulate-success',
  verifyToken,
  topupSimulateValidation,
  topupController.simulateSuccess,
);

/**
 * @openapi
 * /api/v1/topup/order/{order_id}:
 *   get:
 *     tags: [Topup]
 *     summary: Get a single top-up order for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: order_id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Order detail
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TransactionResponse'
 *       404:
 *         description: Transaction not found
 */
router.get('/order/:order_id', verifyToken, topupController.getOrder);

/**
 * @openapi
 * /api/v1/topup/orders:
 *   get:
 *     tags: [Topup]
 *     summary: List all top-up orders for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, paid, granting, success, failed, cancelled, needs_manual_review, expired]
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           default: 0
 *     responses:
 *       200:
 *         description: List of orders
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/TransactionResponse'
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     total:
 *                       type: integer
 *                     limit:
 *                       type: integer
 *                     offset:
 *                       type: integer
 */
router.get('/orders', verifyToken, topupController.listOrders);

// Instant top-up (direct grant without payment redirect)
/**
 * @openapi
 * /api/v1/topup/instant:
 *   post:
 *     tags: [Topup]
 *     summary: Instant top-up with direct grant
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *             properties:
 *               product_id:
 *                 type: string
 *               game_uid:
 *                 type: string
 *               payment_method:
 *                 type: string
 *                 default: instant
 *     responses:
 *       200:
 *         description: Instant top-up successful
 *       400:
 *         description: Bad request
 */
router.post('/instant', verifyToken, topupController.instantTopup);

// Endpoint untuk Webhook (Dipanggil oleh Server Airwallex, tidak butuh login user tapi butuh validasi signature)
/**
 * @openapi
 * /api/v1/topup/webhook:
 *   post:
 *     tags: [Topup]
 *     summary: Receive Airwallex webhook
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WebhookPayload'
 *     responses:
 *       200:
 *         description: Webhook accepted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WebhookResponse'
 *       403:
 *         description: Invalid signature
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/webhook', topupController.handleWebhook);

// GET /api/v1/products - Expose product catalog to frontend
router.get('/products', (req, res) => {
  const catalog = getPublishedCatalog({ includeRoadmap: false });
  res.json({
    success: true,
    data: catalog,
    count: catalog.length,
  });
});

module.exports = router;

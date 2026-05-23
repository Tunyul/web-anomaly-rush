const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');
const { gameUidLinkValidation, gameUidVerifyValidation } = require('../middleware/validation');

// Check User Exists (Public Endpoint)
/**
 * @openapi
 * /api/v1/users/check/{identifier}:
 *   get:
 *     tags: [Users]
 *     summary: Check whether a user exists by id or username
 *     parameters:
 *       - in: path
 *         name: identifier
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: User exists
 *       404:
 *         description: User not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.get('/check/:identifier', userController.checkUser);

// Get User Profile & Wallet (Protected)
/**
 * @openapi
 * /api/v1/users/game-uid:
 *   get:
 *     tags: [Users]
 *     summary: Get linked Game UID status for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Game UID status
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameUidStatusResponse'
 *       401:
 *         description: Missing token
 *       403:
 *         description: Invalid token
 */
router.get('/game-uid', verifyToken, userController.getGameUid);

/**
 * @openapi
 * /api/v1/users/game-uid/link:
 *   post:
 *     tags: [Users]
 *     summary: Link a Game UID and start challenge verification
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LinkGameUidRequest'
 *     responses:
 *       200:
 *         description: Game UID linked and challenge generated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameUidStatusResponse'
 *       400:
 *         description: Validation failed
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationErrorResponse'
 *       409:
 *         description: Game UID already linked to another account
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/game-uid/link', verifyToken, gameUidLinkValidation, userController.linkGameUid);

/**
 * @openapi
 * /api/v1/users/game-uid/verify:
 *   post:
 *     tags: [Users]
 *     summary: Confirm Game UID challenge verification
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/VerifyGameUidRequest'
 *     responses:
 *       200:
 *         description: Game UID verified
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameUidStatusResponse'
 *       400:
 *         description: Validation failed or no Game UID linked
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       403:
 *         description: Invalid challenge token
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post('/game-uid/verify', verifyToken, gameUidVerifyValidation, userController.verifyGameUid);

/**
 * @openapi
 * /api/v1/users/wallet:
 *   get:
 *     tags: [Users]
 *     summary: Get wallet summary for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Wallet summary
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/WalletResponse'
 */
router.get('/wallet', verifyToken, userController.getWallet);

/**
 * @openapi
 * /api/v1/users/transactions:
 *   get:
 *     tags: [Users]
 *     summary: Get transaction history for the authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Transaction list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TransactionResponse'
 */
router.get('/transactions', verifyToken, userController.getTransactions);

/**
 * @openapi
 * /api/v1/dashboard/data:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get dashboard data (packages, missions)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 packages:
 *                   type: array
 *                   items:
 *                     type: object
 *                 missions:
 *                   type: array
 *                   items:
 *                     type: object
 */
router.get('/dashboard/data', verifyToken, userController.getDashboardData);

module.exports = router;

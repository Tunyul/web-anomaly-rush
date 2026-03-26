const express = require('express');
const router = express.Router();
const publicController = require('../controllers/publicController');

/**
 * @openapi
 * /api/v1/public/launch-scope:
 *   get:
 *     tags: [Public]
 *     summary: Get the current launch-scope placeholder and owner-decision state
 *     responses:
 *       200:
 *         description: Public launch-scope snapshot
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/LaunchScopeResponse'
 */
router.get('/launch-scope', publicController.getLaunchScopeSummary);

module.exports = router;

const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/v1/products
/**
 * @openapi
 * /api/v1/products:
 *   get:
 *     tags: [Products]
 *     summary: Get top-up product catalog
 *     responses:
 *       200:
 *         description: Product list
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ProductResponse'
 */
router.get('/', productController.getAllProducts);

module.exports = router;

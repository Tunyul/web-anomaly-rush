const express = require('express');
const router = express.Router();
const topupController = require('../controllers/topupController');
const { verifyToken } = require('../middleware/auth');

// Endpoint untuk User membuat order (Butuh Login)
router.post('/create-order', verifyToken, topupController.createOrder);

// Endpoint untuk simulasi pembayaran di development
router.post('/dev/simulate-success', verifyToken, topupController.simulateSuccess);

// Endpoint untuk Webhook (Dipanggil oleh Server Airwallex, tidak butuh login user tapi butuh validasi signature)
router.post('/webhook', topupController.handleWebhook);

module.exports = router;

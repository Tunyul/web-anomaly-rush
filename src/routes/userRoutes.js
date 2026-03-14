const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');

// Check User Exists (Public Endpoint)
router.get('/check/:identifier', userController.checkUser);

// Get User Profile & Wallet (Protected)
router.get('/wallet', verifyToken, userController.getWallet);
router.get('/transactions', verifyToken, userController.getTransactions);

module.exports = router;

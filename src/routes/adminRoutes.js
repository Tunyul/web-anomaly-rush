const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { verifyToken, requireAdmin } = require('../middleware/auth');

router.get('/overview', verifyToken, requireAdmin, adminController.getOverview);
router.post(
  '/users/:userId/toggle-active',
  verifyToken,
  requireAdmin,
  adminController.toggleUserActive,
);
router.post(
  '/transactions/:orderId/simulate-success',
  verifyToken,
  requireAdmin,
  adminController.simulateTransactionSuccess,
);

module.exports = router;

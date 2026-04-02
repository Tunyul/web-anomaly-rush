const { body } = require('express-validator');
const { getSupportedPaymentMethods } = require('../utils/catalogPolicy');

const rememberMeValidation = body('rememberMe').optional().isBoolean().toBoolean();

const registerValidation = [
  body('email').trim().normalizeEmail().isEmail().withMessage('Format email tidak valid'),
  body('username')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Username minimal 3 karakter')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username hanya boleh huruf, angka, dan underscore'),
  body('password').isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
  rememberMeValidation,
];

const loginValidation = [
  body('identifier').trim().notEmpty().withMessage('Email atau Username wajib diisi'),
  body('password').notEmpty().withMessage('Password wajib diisi'),
  rememberMeValidation,
];

const gameUidLinkValidation = [
  body('game_uid')
    .trim()
    .notEmpty()
    .withMessage('Game UID wajib diisi')
    .isLength({ min: 4, max: 32 })
    .withMessage('Game UID harus 4-32 karakter')
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Game UID hanya boleh huruf, angka, dash, dan underscore'),
];

const gameUidVerifyValidation = [
  body('challenge_token').trim().escape().notEmpty().withMessage('Challenge token wajib diisi'),
];

const topupCreateOrderValidation = [
  body('product_id')
    .trim()
    .notEmpty()
    .withMessage('Product ID wajib diisi')
    .isLength({ max: 64 })
    .withMessage('Product ID terlalu panjang'),
  body('payment_method')
    .optional()
    .trim()
    .isIn(getSupportedPaymentMethods())
    .withMessage('Payment method tidak didukung')
    .isLength({ max: 64 })
    .withMessage('Payment method terlalu panjang'),
];

const topupSimulateValidation = [
  body('order_id')
    .trim()
    .notEmpty()
    .withMessage('Order ID wajib diisi')
    .isLength({ max: 128 })
    .withMessage('Order ID terlalu panjang'),
];

module.exports = {
  registerValidation,
  loginValidation,
  gameUidLinkValidation,
  gameUidVerifyValidation,
  topupCreateOrderValidation,
  topupSimulateValidation,
};

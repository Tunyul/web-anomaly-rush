const { body } = require('express-validator');

const rememberMeValidation = body('rememberMe').optional().isBoolean().toBoolean();

const registerValidation = [
  body('email').isEmail().withMessage('Format email tidak valid'),
  body('username')
    .isLength({ min: 3 })
    .withMessage('Username minimal 3 karakter')
    .matches(/^[a-zA-Z0-9_]+$/)
    .withMessage('Username hanya boleh huruf, angka, dan underscore'),
  body('password').isLength({ min: 6 }).withMessage('Password minimal 6 karakter'),
  rememberMeValidation,
];

const loginValidation = [
  body('identifier').notEmpty().withMessage('Email atau Username wajib diisi'),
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
  body('challenge_token').trim().notEmpty().withMessage('Challenge token wajib diisi'),
];

module.exports = {
  registerValidation,
  loginValidation,
  gameUidLinkValidation,
  gameUidVerifyValidation,
};

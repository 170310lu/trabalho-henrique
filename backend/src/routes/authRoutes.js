const express = require('express');
const { body } = require('express-validator');
const controller = require('../controllers/authController');
const validate = require('../middleware/validate');

const router = express.Router();
router.post('/register', [
  body('name').isString().trim().isLength({ min: 2, max: 100 }).withMessage('Informe um nome entre 2 e 100 caracteres.'),
  body('email').isEmail().withMessage('Informe um e-mail válido.'),
  body('password').isString().isLength({ min: 8, max: 128 }).withMessage('A senha deve ter entre 8 e 128 caracteres.'),
], validate, controller.register);
router.post('/login', [
  body('email').isEmail().withMessage('Informe um e-mail válido.'),
  body('password').isString().notEmpty().withMessage('Informe a senha.'),
], validate, controller.login);

module.exports = router;

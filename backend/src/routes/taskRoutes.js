const express = require('express');
const { body, param } = require('express-validator');
const controller = require('../controllers/taskController');
const authenticate = require('../middleware/authenticate');
const validate = require('../middleware/validate');

const router = express.Router();
const validId = param('id').isInt({ min: 1 }).withMessage('O id deve ser um inteiro positivo.');
const validUpdateBody = body().custom((_, { req }) => {
  const keys = Object.keys(req.body || {});
  return keys.length > 0 && keys.every((key) => ['title', 'description', 'status'].includes(key));
}).withMessage('Informe ao menos um campo permitido para atualizar.');
const validTask = [
  body('title').optional().isString().trim().isLength({ min: 1, max: 150 }).withMessage('O título deve ter até 150 caracteres.'),
  body('description').optional({ nullable: true }).isString().isLength({ max: 2000 }).withMessage('A descrição deve ter até 2000 caracteres.'),
  body('status').optional().isIn(['pending', 'in_progress', 'completed']).withMessage('Status inválido.'),
];

router.use(authenticate);
router.get('/', controller.list);
router.post('/', [
  body('title').isString().trim().isLength({ min: 1, max: 150 }).withMessage('O título é obrigatório e deve ter até 150 caracteres.'),
  ...validTask.slice(1),
], validate, controller.create);
router.get('/:id', validId, validate, controller.get);
router.put('/:id', [validId, validUpdateBody, ...validTask], validate, controller.update);
router.delete('/:id', validId, validate, controller.remove);

module.exports = router;

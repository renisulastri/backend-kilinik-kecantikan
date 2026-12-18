
const express = require('express');
const router = express.Router();

const handler = require('../handlers/pembayaranHandler');
const requireAuth = require('../middleware/requireAuth');

router.use(requireAuth);

router.get('/', handler.getAll);
router.get('/:id', handler.getById);
router.post('/', handler.create);
router.put('/:id', handler.update);
router.delete('/:id', handler.remove);

module.exports = router;

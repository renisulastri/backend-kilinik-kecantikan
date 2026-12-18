
const express = require('express');
const router = express.Router();

const treatmentHandler = require('../handlers/treatmentHandler');
const { requireAuth } = require('../middleware/auth');

// CREATE: Menambahkan treatment
router.post(
  '/',
  requireAuth,
  treatmentHandler.createTreatment
);

// READ: Menampilkan semua treatment
router.get(
  '/',
  requireAuth,
  treatmentHandler.getAllTreatment
);

// READ: Melihat detail treatment
router.get(
  '/:id',
  requireAuth,
  treatmentHandler.getTreatmentById
);

// UPDATE: Mengubah treatment
router.put(
  '/:id',
  requireAuth,
  treatmentHandler.updateTreatment
);

// DELETE: Menghapus treatment
router.delete(
  '/:id',
  requireAuth,
  treatmentHandler.deleteTreatment
);

module.exports = router;

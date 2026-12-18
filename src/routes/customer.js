
const express = require('express');
const router = express.Router();

const customerHandler = require('../handlers/customerHandler');
const { requireAuth } = require('../middleware/auth');

// GET DAFTAR CUSTOMER
router.get('/', requireAuth, customerHandler.getAllCustomer);

// POST TAMBAH CUSTOMER
router.post('/', requireAuth, customerHandler.createCustomer);

// GET DETAIL CUSTOMER
router.get('/:id', requireAuth, customerHandler.getCustomerById);

// PUT UBAH CUSTOMER
router.put('/:id', requireAuth, customerHandler.updateCustomer);

// DELETE CUSTOMER
router.delete('/:id', requireAuth, customerHandler.deleteCustomer);

module.exports = router;


const express = require('express');
const router = express.Router();

const profileHandler = require('../handlers/profileHandler');
const { requireAuth } = require('../middleware/auth');

router.get('/', requireAuth, profileHandler.getProfile);
router.put('/', requireAuth, profileHandler.updateProfile);
router.put('/password', requireAuth, profileHandler.updatePassword);

module.exports = router;

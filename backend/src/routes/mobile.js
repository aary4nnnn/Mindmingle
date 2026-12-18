const express = require('express');
const mobileController = require('../controllers/mobileController');

const router = express.Router();

router.get('/mobile-accessibility', mobileController.getMobileAccessibility);

module.exports = router;

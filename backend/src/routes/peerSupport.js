const express = require('express');
const { body } = require('express-validator');
const peerSupportController = require('../controllers/peerSupportController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

router.post(
  ['/peer-support/connect', '/peer-support'],
  auth,
  [
    body('message').optional().isString().withMessage('Message must be a string')
  ],
  validate,
  peerSupportController.connectPeerSupport
);

module.exports = router;

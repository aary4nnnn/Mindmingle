const express = require('express');
const { body } = require('express-validator');
const reminderController = require('../controllers/reminderController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');

const router = express.Router();

const validFrequencies = ['Daily', 'Weekly', 'Weekdays', 'Weekends'];

router.post(
  '/reminders',
  auth,
  [
    body('exercise').trim().notEmpty().withMessage('Exercise is required'),
    body('frequency')
      .notEmpty()
      .withMessage('Frequency is required')
      .isIn(validFrequencies)
      .withMessage(`Frequency must be one of: ${validFrequencies.join(', ')}`),
    body('time').trim().notEmpty().withMessage('Time is required')
  ],
  validate,
  reminderController.createReminder
);

router.get('/reminders', auth, reminderController.getReminders);

module.exports = router;

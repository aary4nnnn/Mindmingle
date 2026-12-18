const express = require('express');
const exerciseController = require('../controllers/exerciseController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get(['/mindfulness-exercises', '/exercises'], auth, exerciseController.getMindfulnessExercises);

module.exports = router;

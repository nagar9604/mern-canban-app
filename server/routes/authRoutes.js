const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// Public routes (Koi token nahi chahiye)
router.post('/register', register);
router.post('/login', login);

// Private route (Logged-in user ka token chahiye)
router.get('/me', protect, getMe);

module.exports = router;
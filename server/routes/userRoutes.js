const express = require('express');
const router = express.Router();
const { searchUsers, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All routes protected

router.get('/search', searchUsers);      // GET /api/users/search?query=shruti
router.put('/profile', updateProfile);    // PUT /api/users/profile

module.exports = router;
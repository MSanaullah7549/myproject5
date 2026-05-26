const express = require('express');
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/profile', authMiddleware.protect, userController.getProfile);
router.patch('/profile', authMiddleware.protect, userController.updateProfile);

module.exports = router;

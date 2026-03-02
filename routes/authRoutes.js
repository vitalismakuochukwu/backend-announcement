const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controller/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', getMe); // Note: This usually requires auth middleware to populate req.user

module.exports = router;
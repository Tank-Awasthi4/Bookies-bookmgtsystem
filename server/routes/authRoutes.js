
const express = require('express');
const authController = require('../controllers/authController');
const { validateSignup, validateLogin } = require('../middleware/validationMiddleware');
const router = express.Router();
router.post('/signup', validateSignup, authController.signup.bind(authController));
router.post('/login', validateLogin, authController.login.bind(authController));
router.post('/logout', authController.logout.bind(authController));
router.post('/forgot-password', authController.forgotPassword.bind(authController));
router.post('/reset-password', authController.resetPassword.bind(authController));
router.post('/refresh', authController.refreshToken.bind(authController));
module.exports = router;

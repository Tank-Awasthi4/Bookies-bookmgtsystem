const express = require('express');
const router = express.Router();
const stripeController = require('../controllers/stripeController');
const { protect } = require('../middleware/authMiddleware');
const bodyParser = require('body-parser');

router.post('/webhook', bodyParser.raw({ type: 'application/json' }), stripeController.webhookHandler);

router.post('/create-checkout-session', protect, stripeController.createCheckoutSession);

module.exports = router;

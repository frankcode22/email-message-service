const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const {
  validateEmail,
  validateSMS,
  validateBulkEmail,
  validateBulkSMS,
  handleValidationErrors
} = require('../middleware/validator');

// Health check
router.get('/health', messageController.healthCheck);

// Email routes
router.post(
  '/email/send',
  validateEmail,
  handleValidationErrors,
  messageController.sendEmail
);

router.post(
  '/email/bulk',
  validateBulkEmail,
  handleValidationErrors,
  messageController.sendBulkEmails
);

// SMS routes
router.post(
  '/sms/send',
  validateSMS,
  handleValidationErrors,
  messageController.sendSMS
);

router.post(
  '/sms/bulk',
  validateBulkSMS,
  handleValidationErrors,
  messageController.sendBulkSMS
);

router.get('/sms/fetch', messageController.fetchSMSMessages);

module.exports = router;

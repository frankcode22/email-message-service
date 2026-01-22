const { body, validationResult } = require('express-validator');

const validateInquiry = [
  body('adminEmail').isEmail().withMessage('Valid admin email is required'),
  body('customerEmail').isEmail().withMessage('Valid customer email is required'),
  body('name').notEmpty().withMessage('Name is required'),
  body('message').notEmpty().withMessage('Message is required')
];

const validateAcknowledgement = [
  body('customerEmail').isEmail().withMessage('Valid customer email is required'),
  body('name').notEmpty().withMessage('Name is required')
];

const validateEmail = [
  body('to').isEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().withMessage('Subject is required'),
  body('message').notEmpty().withMessage('Message is required')
];

const validateSMS = [
  body('to')
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^\+?[1-9]\d{1,14}$/)
    .withMessage('Valid phone number with country code is required'),
  body('message')
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ max: 160 })
    .withMessage('Message must be 160 characters or less')
];

const validateBulkEmail = [
  body('emails').isArray({ min: 1 }).withMessage('Emails array is required'),
  body('emails.*.to').isEmail().withMessage('Valid email is required'),
  body('emails.*.subject').notEmpty().withMessage('Subject is required'),
  body('emails.*.message').notEmpty().withMessage('Message is required')
];

const validateBulkSMS = [
  body('messages').isArray({ min: 1 }).withMessage('Messages array is required'),
  body('messages.*.to').notEmpty().withMessage('Phone number is required'),
  body('messages.*.message').notEmpty().withMessage('Message is required')
];

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      success: false, 
      errors: errors.array() 
    });
  }
  next();
};

module.exports = {
  validateInquiry,
  validateAcknowledgement,
  validateEmail,
  validateSMS,
  validateBulkEmail,
  validateBulkSMS,
  handleValidationErrors
};
const emailService = require('../services/emailService');
const smsService = require('../services/smsService');

class MessageController {
  // Send inquiry email to admin
  async sendInquiry(req, res) {
    try {
      const { 
        adminEmail, 
        customerEmail, 
        name, 
        phoneNo, 
        product, 
        message,
        companyName
      } = req.body;
      
      const result = await emailService.sendInquiryEmail({
        adminEmail,
        customerEmail,
        name,
        phoneNo,
        product,
        message,
        companyName
      });
      
      if (result.success) {
        res.status(200).json({
          success: true,
          message: 'Inquiry email sent successfully',
          data: result
        });
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  // Send acknowledgement email to customer
  async sendAcknowledgement(req, res) {
    try {
      const { 
        customerEmail, 
        name,
        companyName,
        companyEmail,
        companyWebsite,
        companyPhone
      } = req.body;
      
      const result = await emailService.sendAcknowledgementEmail({
        customerEmail,
        name,
        companyName,
        companyEmail,
        companyWebsite,
        companyPhone
      });
      
      if (result.success) {
        res.status(200).json({
          success: true,
          message: 'Acknowledgement email sent successfully',
          data: result
        });
      } else {
        res.status(500).json(result);
      }
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  // Send both inquiry and acknowledgement
  async sendInquiryWithAcknowledgement(req, res) {
    try {
      const { 
        adminEmail, 
        customerEmail, 
        name, 
        phoneNo, 
        product, 
        message,
        companyName,
        companyEmail,
        companyWebsite,
        companyPhone
      } = req.body;
      
      // Send inquiry to admin
      const inquiryResult = await emailService.sendInquiryEmail({
        adminEmail,
        customerEmail,
        name,
        phoneNo,
        product,
        message,
        companyName
      });
      
      // Send acknowledgement to customer
      const ackResult = await emailService.sendAcknowledgementEmail({
        customerEmail,
        name,
        companyName,
        companyEmail,
        companyWebsite,
        companyPhone
      });
      
      res.status(200).json({
        success: true,
        message: 'Emails sent successfully',
        data: {
          inquiry: inquiryResult,
          acknowledgement: ackResult
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async sendEmail(req, res) {
    try {
      const { to, subject, message, html, replyTo, attachments } = req.body;
      
      const result = await emailService.sendEmail({
        to,
        subject,
        text: message,
        html: html || message,
        replyTo,
        attachments
      });
      
      res.status(200).json({
        success: true,
        message: 'Email sent successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async sendBulkEmails(req, res) {
    try {
      const { emails } = req.body;
      
      const formattedEmails = emails.map(e => ({
        to: e.to,
        subject: e.subject,
        text: e.message,
        html: e.html || e.message
      }));
      
      const results = await emailService.sendBulkEmails(formattedEmails);
      
      res.status(200).json({
        success: true,
        message: 'Bulk emails processed',
        data: results
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async sendSMS(req, res) {
    try {
      const { to, message, from } = req.body;
      
      const result = await smsService.sendSMS({ to, message, from });
      
      res.status(200).json({
        success: true,
        message: 'SMS sent successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async sendBulkSMS(req, res) {
    try {
      const { messages } = req.body;
      
      const results = await smsService.sendBulkSMS(messages);
      
      res.status(200).json({
        success: true,
        message: 'Bulk SMS processed',
        data: results
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async fetchSMSMessages(req, res) {
    try {
      const { lastReceivedId } = req.query;
      
      const result = await smsService.fetchMessages(lastReceivedId);
      
      res.status(200).json({
        success: true,
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  
  async healthCheck(req, res) {
    res.status(200).json({
      success: true,
      message: 'Message service is running',
      services: {
        email: 'active',
        sms: 'active'
      }
    });
  }
}

module.exports = new MessageController();
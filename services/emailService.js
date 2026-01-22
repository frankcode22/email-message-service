const nodemailer = require('nodemailer');
const config = require('../config');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.email.host,
      port: config.email.port,
      secure: config.email.secure,
      auth: config.email.auth,
      tls: config.email.tls
    });
    
    this.verifyConnection();
  }
  
  async verifyConnection() {
    try {
      await this.transporter.verify();
      console.log('✓ Email service ready');
    } catch (error) {
      console.error('✗ Email service error:', error.message);
    }
  }
  
  // Send inquiry/contact form email to admin
  async sendInquiryEmail({ 
    adminEmail, 
    customerEmail, 
    name, 
    phoneNo, 
    product, 
    message,
    companyName = 'BenMav Solutions'
  }) {
    try {
      const mailOptions = {
        from: `"${companyName}" <${config.email.from}>`,
        to: adminEmail,
        replyTo: customerEmail,
        subject: `NEW INQUIRY FROM ${companyName.toUpperCase()}`,
        text: `
Hello,

You've received a new inquiry.

Name: ${name}
Email: ${customerEmail}
Phone Number: ${phoneNo || 'N/A'}
Product: ${product || 'N/A'}

Message:
${message}

Regards,  
${companyName} Team
        `,
        html: `
          
            Hello,
            You've received a new inquiry.
            
              Name: ${name}
              Email: ${customerEmail}
              Phone Number: ${phoneNo || 'N/A'}
              Product: ${product || 'N/A'}
            
            Message:
            ${message}
            
            Regards,${companyName} Team
          
        `
      };
      
      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent:', info.response);
      
      return {
        success: true,
        messageId: info.messageId,
        response: info.response
      };
    } catch (error) {
      console.error('Error sending inquiry email:', error);
      return {
        success: false,
        error: 'Failed to send email',
        details: error.message
      };
    }
  }
  
  // Send acknowledgement email to customer
  async sendAcknowledgementEmail({ 
    customerEmail, 
    name,
    companyName = 'BenMav Solutions',
    companyEmail = config.email.from,
    companyWebsite = 'www.benmav.co.ke',
    companyPhone = '+254 XXX XXXXXX'
  }) {
    try {
      const htmlMessage = `

  Dear ${name},

  
    Thank you for reaching out to ${companyName}.
  

  
    We have successfully received your enquiry, and our team is currently reviewing your message.
  

  
    A member of our team will get back to you as soon as possible — typically within 2 hours.
  

  
    In the meantime, feel free to respond to this email should you wish to provide any additional details or attachments.
  

  
    We sincerely appreciate your interest in our services and look forward to assisting you.
  

  Warm regards,
    The ${companyName} Team
  

  

  📧 Email: ${companyEmail}
  🌐 Website: ${companyWebsite}
  📞 Phone: ${companyPhone}

      `;

      const mailOptions = {
        from: config.email.from,
        to: customerEmail,
        subject: `${companyName} Customer Support: Your Enquiry/Message Has Been Received`,
        html: htmlMessage
      };
      
      const info = await this.transporter.sendMail(mailOptions);
      console.log('Acknowledgement email sent:', info.response);
      
      return {
        success: true,
        messageId: info.messageId,
        response: info.response
      };
    } catch (error) {
      console.error('Error sending acknowledgement email:', error);
      return {
        success: false,
        error: 'Failed to send acknowledgement email',
        details: error.message
      };
    }
  }
  
  // Generic send email (for custom use cases)
  async sendEmail({ to, subject, text, html, replyTo, attachments = [] }) {
    try {
      const mailOptions = {
        from: config.email.from,
        to,
        subject,
        text,
        html,
        replyTo,
        attachments
      };
      
      const info = await this.transporter.sendMail(mailOptions);
      
      return {
        success: true,
        messageId: info.messageId,
        response: info.response
      };
    } catch (error) {
      console.error('Email send error:', error);
      throw new Error(`Failed to send email: ${error.message}`);
    }
  }
  
  async sendBulkEmails(emails) {
    const results = [];
    
    for (const email of emails) {
      try {
        const result = await this.sendEmail(email);
        results.push({ ...email, ...result });
      } catch (error) {
        results.push({ 
          ...email, 
          success: false, 
          error: error.message 
        });
      }
    }
    
    return results;
  }
}

module.exports = new EmailService();
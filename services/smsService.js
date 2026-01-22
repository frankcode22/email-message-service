const AfricasTalking = require('africastalking');
const config = require('../config');

class SMSService {
  constructor() {
    this.client = AfricasTalking({
      apiKey: config.africastalking.apiKey,
      username: config.africastalking.username
    });
    
    this.sms = this.client.SMS;
    console.log('✓ SMS service initialized');
  }
  
  async sendSMS({ to, message, from = null }) {
    try {
      const options = {
        to: Array.isArray(to) ? to : [to],
        message,
        ...(from && { from })
      };
      
      const response = await this.sms.send(options);
      
      return {
        success: true,
        data: response.SMSMessageData
      };
    } catch (error) {
      console.error('SMS send error:', error);
      throw new Error(`Failed to send SMS: ${error.message}`);
    }
  }
  
  async sendBulkSMS(messages) {
    const results = [];
    
    for (const msg of messages) {
      try {
        const result = await this.sendSMS(msg);
        results.push({ ...msg, ...result });
      } catch (error) {
        results.push({ 
          ...msg, 
          success: false, 
          error: error.message 
        });
      }
    }
    
    return results;
  }
  
  async fetchMessages(lastReceivedId = null) {
    try {
      const options = lastReceivedId ? { lastReceivedId } : {};
      const messages = await this.sms.fetchMessages(options);
      
      return {
        success: true,
        messages: messages.SMSMessageData.Messages
      };
    } catch (error) {
      console.error('Fetch messages error:', error);
      throw new Error(`Failed to fetch messages: ${error.message}`);
    }
  }
}

module.exports = new SMSService();
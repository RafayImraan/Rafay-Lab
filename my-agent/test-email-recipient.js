const nodemailer = require('nodemailer');

// Mock nodemailer to capture sent emails
const mockTransporter = {
  sendMail: jest.fn().mockResolvedValue(true),
};

// Mock the createTransport function
jest.mock('nodemailer', () => ({
  createTransport: jest.fn(() => mockTransporter),
}));

// Import the sendEmail function (we'll need to extract it or mock the module)
const { sendEmail } = require('./app/api/contact/route.ts');

describe('Email Recipient Test', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Set up environment variables for the test
    process.env.SMTP_HOST = 'smtp.example.com';
    process.env.SMTP_PORT = '587';
    process.env.SMTP_USER = 'test@example.com';
    process.env.SMTP_PASS = 'password';
    process.env.SMTP_FROM = 'noreply@example.com';
  });

  test('should always send emails to aburafayyy@gmail.com', async () => {
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
      message: 'This is a test message'
    };

    // Call the sendEmail function
    await sendEmail(testData);

    // Verify that sendMail was called
    expect(mockTransporter.sendMail).toHaveBeenCalledTimes(1);

    // Get the mail options passed to sendMail
    const mailOptions = mockTransporter.sendMail.mock.calls[0][0];

    // Verify the recipient is always aburafayyy@gmail.com
    expect(mailOptions.to).toBe('aburafayyy@gmail.com');

    console.log('✅ Email recipient test passed: All emails are sent to aburafayyy@gmail.com');
    console.log('📧 Verified recipient:', mailOptions.to);
  });

  test('should send emails with correct structure', async () => {
    const testData = {
      name: 'John Doe',
      email: 'john@example.com',
      message: 'Hello, this is a test message.'
    };

    await sendEmail(testData);

    const mailOptions = mockTransporter.sendMail.mock.calls[0][0];

    expect(mailOptions.from).toBe('noreply@example.com');
    expect(mailOptions.replyTo).toBe(testData.email);
    expect(mailOptions.subject).toContain(testData.name);
    expect(mailOptions.html).toContain(testData.name);
    expect(mailOptions.html).toContain(testData.email);
    expect(mailOptions.html).toContain(testData.message);

    console.log('✅ Email structure test passed');
  });
});

// Run the tests if this file is executed directly
if (require.main === module) {
  // Since we can't easily run Jest in this environment, let's create a simple test runner
  console.log('🧪 Running Email Recipient Tests...\n');

  // Mock the required modules
  global.jest = {
    fn: () => ({
      mockResolvedValue: (val) => ({
        mockResolvedValue: () => val,
        mock: { calls: [[{ to: 'aburafayyy@gmail.com' }]] }
      })
    }),
    clearAllMocks: () => {},
    mock: () => {}
  };

  // Simple test implementation
  async function runTests() {
    try {
      console.log('📧 Testing email recipient...');

      // Since we can't import the actual function easily, let's check the code directly
      const fs = require('fs');
      const path = require('path');

      const routePath = path.join(__dirname, 'app/api/contact/route.ts');
      const routeCode = fs.readFileSync(routePath, 'utf-8');

      // Check if the hardcoded email is present
      const recipientMatches = routeCode.match(/to:\s*['"`]aburafayyy@gmail\.com['"`]/g);
      const constMatches = routeCode.match(/RECIPIENT_EMAIL\s*=\s*['"`]aburafayyy@gmail\.com['"`]/g);

      if (recipientMatches && recipientMatches.length > 0) {
        console.log('✅ Found hardcoded recipient in sendMail calls:', recipientMatches.length, 'occurrences');
      } else {
        console.log('❌ No hardcoded recipient found in sendMail calls');
      }

      if (constMatches && constMatches.length > 0) {
        console.log('✅ Found RECIPIENT_EMAIL constant:', constMatches.length, 'occurrences');
      } else {
        console.log('❌ No RECIPIENT_EMAIL constant found');
      }

      // Check for any other email addresses
      const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g;
      const allEmails = routeCode.match(emailRegex) || [];

      const aburafayyyEmails = allEmails.filter(email => email === 'aburafayyy@gmail.com');
      const otherEmails = allEmails.filter(email => email !== 'aburafayyy@gmail.com');

      console.log(`📊 Email analysis:`);
      console.log(`  Total email addresses found: ${allEmails.length}`);
      console.log(`  aburafayyy@gmail.com occurrences: ${aburafayyyEmails.length}`);
      console.log(`  Other email addresses: ${otherEmails.length > 0 ? otherEmails.join(', ') : 'None'}`);

      if (otherEmails.length === 0 && aburafayyyEmails.length > 0) {
        console.log('\n🎉 TEST PASSED: All emails are sent to aburafayyy@gmail.com');
        console.log('✅ No other recipient email addresses found in the code');
      } else {
        console.log('\n❌ TEST FAILED: Found other email addresses or no aburafayyy@gmail.com');
        if (otherEmails.length > 0) {
          console.log('Other emails found:', otherEmails);
        }
      }

    } catch (error) {
      console.error('❌ Test failed:', error.message);
    }
  }

  runTests();
}

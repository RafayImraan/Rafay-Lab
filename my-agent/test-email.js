const fs = require('fs');
const path = require('path');

// Test data
const testData = {
  name: 'John Doe',
  email: 'john@example.com',
  message: 'This is a test message from the contact form. I would like to inquire about your services.',
  timestamp: new Date().toLocaleString()
};

async function testEmailTemplate() {
  try {
    console.log('🧪 Testing Email Template Functionality...\n');

    // Load the HTML template
    const templatePath = path.join(__dirname, 'email-templates', 'contact-notification.html');
    console.log('📁 Loading template from:', templatePath);

    let htmlTemplate = fs.readFileSync(templatePath, 'utf-8');
    console.log('✅ Template loaded successfully\n');

    // Check for placeholders
    const placeholders = ['{{name}}', '{{email}}', '{{message}}', '{{timestamp}}'];
    console.log('🔍 Checking for placeholders:');
    placeholders.forEach(placeholder => {
      const hasPlaceholder = htmlTemplate.includes(placeholder);
      console.log(`  ${placeholder}: ${hasPlaceholder ? '✅ Found' : '❌ Missing'}`);
    });
    console.log('');

    // Replace placeholders
    console.log('🔄 Replacing placeholders with test data...');
    let renderedHtml = htmlTemplate
      .replace(/{{name}}/g, testData.name)
      .replace(/{{email}}/g, testData.email)
      .replace(/{{message}}/g, testData.message)
      .replace(/{{timestamp}}/g, testData.timestamp);

    console.log('✅ Placeholders replaced successfully\n');

    // Verify replacements
    console.log('✨ Verification:');
    console.log(`  Name replaced: ${renderedHtml.includes(testData.name) ? '✅' : '❌'}`);
    console.log(`  Email replaced: ${renderedHtml.includes(testData.email) ? '✅' : '❌'}`);
    console.log(`  Message replaced: ${renderedHtml.includes(testData.message) ? '✅' : '❌'}`);
    console.log(`  Timestamp replaced: ${renderedHtml.includes(testData.timestamp) ? '✅' : '❌'}`);
    console.log('');

    // Check HTML structure
    const hasHtmlTag = renderedHtml.includes('<html');
    const hasHeadTag = renderedHtml.includes('<head>');
    const hasBodyTag = renderedHtml.includes('<body>');
    const hasTitleTag = renderedHtml.includes('<title>');

    console.log('📋 HTML Structure Check:');
    console.log(`  HTML tag: ${hasHtmlTag ? '✅' : '❌'}`);
    console.log(`  Head tag: ${hasHeadTag ? '✅' : '❌'}`);
    console.log(`  Body tag: ${hasBodyTag ? '✅' : '❌'}`);
    console.log(`  Title tag: ${hasTitleTag ? '✅' : '❌'}`);
    console.log('');

    // Save rendered HTML for manual inspection
    const outputPath = path.join(__dirname, 'test-email-output.html');
    fs.writeFileSync(outputPath, renderedHtml);
    console.log('💾 Rendered HTML saved to:', outputPath);
    console.log('');

    console.log('🎉 Email template test completed successfully!');
    console.log('📧 You can now open test-email-output.html in a browser to preview the email.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

// Run the test
testEmailTemplate();

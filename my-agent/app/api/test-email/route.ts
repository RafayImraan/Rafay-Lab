import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const { name, email, message } = await request.json();

    // Load the HTML template
    const templatePath = path.join(process.cwd(), 'email-templates', 'contact-notification.html');
    let htmlTemplate = await fs.readFile(templatePath, 'utf-8');

    // Replace placeholders with test data
    const timestamp = new Date().toLocaleString();
    htmlTemplate = htmlTemplate
      .replace(/{{name}}/g, name || 'John Doe')
      .replace(/{{email}}/g, email || 'john@example.com')
      .replace(/{{message}}/g, message || 'This is a test message from the contact form.')
      .replace(/{{timestamp}}/g, timestamp);

    return NextResponse.json({
      success: true,
      message: 'Test email template rendered successfully',
      html: htmlTemplate,
      previewUrl: `/api/test-email/preview?name=${encodeURIComponent(name || 'John Doe')}&email=${encodeURIComponent(email || 'john@example.com')}&message=${encodeURIComponent(message || 'This is a test message.')}`
    });

  } catch (error) {
    console.error('Test email error:', error);
    return NextResponse.json(
      { error: 'Failed to render test email template' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'Test Email API',
    usage: 'POST with { name, email, message } to render email template'
  });
}

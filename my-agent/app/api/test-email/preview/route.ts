import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get('name') || 'John Doe';
    const email = searchParams.get('email') || 'john@example.com';
    const message = searchParams.get('message') || 'This is a test message from the contact form.';

    // Load the HTML template
    const templatePath = path.join(process.cwd(), 'email-templates', 'contact-notification.html');
    let htmlTemplate = await fs.readFile(templatePath, 'utf-8');

    // Replace placeholders with test data
    const timestamp = new Date().toLocaleString();
    htmlTemplate = htmlTemplate
      .replace(/{{name}}/g, name)
      .replace(/{{email}}/g, email)
      .replace(/{{message}}/g, message)
      .replace(/{{timestamp}}/g, timestamp);

    return new NextResponse(htmlTemplate, {
      headers: {
        'Content-Type': 'text/html',
      },
    });

  } catch (error) {
    console.error('Preview error:', error);
    return NextResponse.json(
      { error: 'Failed to render email preview' },
      { status: 500 }
    );
  }
}

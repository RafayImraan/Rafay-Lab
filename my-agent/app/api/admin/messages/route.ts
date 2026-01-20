import { NextRequest, NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

const MESSAGES_FILE = path.join(process.cwd(), 'contact-messages.json');

export async function GET(request: NextRequest) {
  try {
    // Simple authentication - in production, use proper auth
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7); // Remove 'Bearer '
    if (token !== 'admin-token') {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    // Read messages from file
    let messages = [];
    try {
      const data = await fs.readFile(MESSAGES_FILE, 'utf8');
      messages = JSON.parse(data);
    } catch (error) {
      // File doesn't exist or is empty
      messages = [];
    }

    return NextResponse.json({ messages });

  } catch (error) {
    console.error('Admin messages error:', error);
    return NextResponse.json(
      { error: 'An error occurred' },
      { status: 500 }
    );
  }
}

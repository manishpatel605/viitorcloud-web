import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { name, email, reportTitle, reportPath } = await request.json();

    // Validate required fields
    if (!name || !email || !reportTitle || !reportPath) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Here you would typically:
    // 1. Save the user's information to your database
    // 2. Send a confirmation email
    // 3. Generate or retrieve the download URL

    // For now, we'll just return the report path as the download URL
    return NextResponse.json({
      success: true,
      downloadUrl: reportPath
    });

  } catch (error) {
    console.error('Error processing download request:', error);
    return NextResponse.json(
      { error: 'Failed to process download request' },
      { status: 500 }
    );
  }
} 
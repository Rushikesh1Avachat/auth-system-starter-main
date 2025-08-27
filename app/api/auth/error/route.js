// app/api/auth/error/route.js

import { NextResponse } from 'next/server';

export async function GET(request) {
  // Handle the GET request to /api/auth/error
  // For example, you might return a JSON response
  return NextResponse.json({ message: 'An error occurred during authentication.' });
}

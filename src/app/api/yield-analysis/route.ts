import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const BACKEND_API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!BACKEND_API_URL) {
  throw new Error('NEXT_PUBLIC_API_URL environment variable is not set');
}

/**
 * POST /api/yield-analysis
 * Proxy endpoint that forwards requests to the backend API to avoid CORS issues.
 * The frontend makes requests to this same-origin endpoint, and we forward them
 * server-side to the actual backend.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await axios.post(
      `${BACKEND_API_URL}/api/yield-analysis`,
      body,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Proxy error:', error);

    if (axios.isAxiosError(error) && error.response) {
      return NextResponse.json(
        { error: `Backend API error: ${error.response.statusText}` },
        { status: error.response.status }
      );
    }

    return NextResponse.json(
      { error: 'Failed to proxy request to backend' },
      { status: 500 }
    );
  }
}

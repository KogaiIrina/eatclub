import { NextResponse } from 'next/server';
import { parseApiResponse } from '@/types';
import { logger } from '@/lib/logger';
import { API_ENDPOINTS, CACHE_DURATIONS } from '@/lib/constants';

export async function GET() {
  try {
    const res = await fetch(API_ENDPOINTS.EXTERNAL_RESTAURANTS, {
      next: { revalidate: CACHE_DURATIONS.REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Failed to fetch: ${res.status}` },
        { status: res.status }
      );
    }

    const rawData = await res.json();
    const { restaurants } = parseApiResponse(rawData);

    return NextResponse.json({ restaurants });
  } catch (error) {
    logger.error('API route error', error);
    return NextResponse.json(
      { error: 'Failed to fetch restaurants' },
      { status: 500 }
    );
  }
}

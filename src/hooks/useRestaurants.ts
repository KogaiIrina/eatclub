'use client';

import { useQuery } from '@tanstack/react-query';
import { Restaurant } from '@/types';
import { logger } from '@/lib/logger';
import { API_ENDPOINTS } from '@/lib/constants';

interface ApiResponse {
  restaurants: Restaurant[];
  error?: string;
}

async function fetchRestaurantsClient(): Promise<Restaurant[]> {
  const res = await fetch(API_ENDPOINTS.INTERNAL_RESTAURANTS);

  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }

  const data: ApiResponse = await res.json();

  if (data.error) {
    throw new Error(data.error);
  }

  logger.info('Successfully fetched restaurants via React Query', { count: data.restaurants.length });

  return data.restaurants;
}

export function useRestaurants() {
  return useQuery({
    queryKey: ['restaurants'],
    queryFn: fetchRestaurantsClient,
  });
}


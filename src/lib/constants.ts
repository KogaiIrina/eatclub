/**
 * Application constants - centralized configuration values
 */

export const API_ENDPOINTS = {
  EXTERNAL_RESTAURANTS: 'https://eccdn.com.au/misc/challengedata.json',
  INTERNAL_RESTAURANTS: '/api/restaurants',
} as const;

export const OFFER_TYPES = {
  DINE_IN: 'Dine-in',
  TAKEAWAY: 'Takeaway',
} as const;

export const OFFER_TYPE_OPTIONS = [OFFER_TYPES.DINE_IN, OFFER_TYPES.TAKEAWAY] as const;

export const CACHE_DURATIONS = {
  STALE_TIME: 5 * 60 * 1000,    // 5 minutes
  GC_TIME: 30 * 60 * 1000,       // 30 minutes
  REVALIDATE_SECONDS: 300,       // 5 minutes (for Next.js fetch)
} as const;

export const EXTERNAL_URLS = {
  DOWNLOAD_APP: 'https://eatclub.com.au/outbound?url=https%3A%2F%2Flinks.eatclub.com.au%2F5gzsBqtcHFb',
} as const;

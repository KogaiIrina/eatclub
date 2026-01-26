'use client';

import { useMemo, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useRestaurants } from '@/hooks/useRestaurants';
import RestaurantCard from './RestaurantCard';
import SearchBar from './SearchBar';
import { Restaurant } from '@/types';
import { toggleArrayItem } from '@/lib/utils';
import AboutSection from './AboutSection';
import RestaurantListSkeleton from './RestaurantListSkeleton';

function extractCuisines(restaurants: Restaurant[]): string[] {
  return Array.from(new Set(restaurants.flatMap(restaurant => restaurant.cuisines))).sort();
}

function extractSuburbs(restaurants: Restaurant[]): string[] {
  return Array.from(new Set(restaurants.map(restaurant => restaurant.suburb))).sort();
}

export type { FilterState } from '@/lib/filter';
import { filterRestaurants, FilterState } from '@/lib/filter';

const URL_PARAMS = {
  SEARCH: 'q',
  CUISINES: 'cuisines',
  OFFER_TYPES: 'offer',
  SUBURBS: 'suburb',
} as const;

function parseFiltersFromUrl(searchParams: URLSearchParams): FilterState {
  return {
    searchTerm: searchParams.get(URL_PARAMS.SEARCH) || '',
    cuisines: searchParams.get(URL_PARAMS.CUISINES)?.split(',').filter(Boolean) || [],
    offerTypes: searchParams.get(URL_PARAMS.OFFER_TYPES)?.split(',').filter(Boolean) || [],
    suburbs: searchParams.get(URL_PARAMS.SUBURBS)?.split(',').filter(Boolean) || [],
  };
}

function buildUrlParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.searchTerm) {
    params.set(URL_PARAMS.SEARCH, filters.searchTerm);
  }
  if (filters.cuisines.length > 0) {
    params.set(URL_PARAMS.CUISINES, filters.cuisines.join(','));
  }
  if (filters.offerTypes.length > 0) {
    params.set(URL_PARAMS.OFFER_TYPES, filters.offerTypes.join(','));
  }
  if (filters.suburbs.length > 0) {
    params.set(URL_PARAMS.SUBURBS, filters.suburbs.join(','));
  }

  return params;
}

export default function RestaurantList() {
  const { data: restaurants = [], isLoading, error } = useRestaurants();
  const searchParams = useSearchParams();
  const router = useRouter();

  const filters = useMemo(() => parseFiltersFromUrl(searchParams), [searchParams]);

  const updateFilters = useCallback((updates: Partial<FilterState>) => {
    const newFilters = { ...filters, ...updates };
    const params = buildUrlParams(newFilters);
    const queryString = params.toString();
    router.push(queryString ? `/?${queryString}` : '/', { scroll: false });
  }, [filters, router]);

  const toggleCuisine = useCallback((cuisine: string) => {
    updateFilters({ cuisines: toggleArrayItem(filters.cuisines, cuisine) });
  }, [filters.cuisines, updateFilters]);

  const allCuisines = useMemo(() => extractCuisines(restaurants), [restaurants]);
  const allSuburbs = useMemo(() => extractSuburbs(restaurants), [restaurants]);

  const filteredAndSortedRestaurants = useMemo(() => {
    return filterRestaurants(restaurants, filters);
  }, [restaurants, filters]);

  if (isLoading) {
    return <RestaurantListSkeleton />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Failed to load restaurants</h2>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AboutSection />
      <div>
        <SearchBar
          filters={filters}
          onUpdateFilters={updateFilters}
          onToggleCuisine={toggleCuisine}
          allCuisines={allCuisines}
          allSuburbs={allSuburbs}
        />
      </div>

      <main className="p-4 bg-transparent min-h-[calc(100vh-140px)]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredAndSortedRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.objectId} restaurant={restaurant} />
          ))}

          {filteredAndSortedRestaurants.length === 0 && (
            <div className="col-span-full text-center py-20 text-gray-500">
              <p className="text-lg font-medium">No restaurants found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}

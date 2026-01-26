import { Restaurant } from '@/types';
import { getBestDiscount, isRestaurantOpen, filterValidDeals } from '@/lib/utils';
import { OFFER_TYPES } from '@/lib/constants';

export interface FilterState {
  searchTerm: string;
  cuisines: string[];
  offerTypes: string[];
  suburbs: string[];
}

export function filterRestaurants(restaurants: Restaurant[], filters: FilterState): Restaurant[] {
  let result = restaurants
    .filter(isRestaurantOpen)
    .filter(restaurant => filterValidDeals(restaurant.deals).length > 0);
  if (filters.searchTerm) {
    const lowerTerm = filters.searchTerm.toLowerCase();
    result = result.filter(restaurant =>
      restaurant.name.toLowerCase().includes(lowerTerm) ||
      restaurant.cuisines.some(cuisine => cuisine.toLowerCase().includes(lowerTerm))
    );
  }

  if (filters.cuisines.length > 0) {
    result = result.filter(restaurant =>
      restaurant.cuisines.some(cuisine => filters.cuisines.includes(cuisine))
    );
  }

  if (filters.offerTypes.length > 0) {
    result = result.filter(restaurant => {
      const wantsDineIn = filters.offerTypes.includes(OFFER_TYPES.DINE_IN);
      const wantsTakeaway = filters.offerTypes.includes(OFFER_TYPES.TAKEAWAY);

      const hasDineIn = restaurant.deals.some(deal => deal.dineIn);
      const hasTakeaway = restaurant.deals.some(deal => !deal.dineIn);

      if (wantsDineIn && wantsTakeaway) return hasDineIn || hasTakeaway;
      if (wantsDineIn) return hasDineIn;
      if (wantsTakeaway) return hasTakeaway;
      return true;
    });
  }

  if (filters.suburbs.length > 0) {
    result = result.filter(restaurant => filters.suburbs.includes(restaurant.suburb));
  }
  result.sort((restaurantA, restaurantB) => {
    return getBestDiscount(restaurantB.deals) - getBestDiscount(restaurantA.deals);
  });

  return result;
}

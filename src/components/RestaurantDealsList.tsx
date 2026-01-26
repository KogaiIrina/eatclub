'use client';

import { Deal, Restaurant } from '@/types';
import { useMemo } from 'react';
import { isRestaurantOpen, filterValidDeals } from '@/lib/utils';
import DownloadButton from './DownloadButton';
import DealCard from './DealCard';

interface Props {
  deals: Deal[];
  restaurant: Restaurant;
}

export default function RestaurantDealsList({ deals, restaurant }: Props) {
  const isOpen = isRestaurantOpen(restaurant);

  const sortedDeals = useMemo(() => {
    const validDeals = filterValidDeals(deals);

    return validDeals.sort(
      (a, b) => b.discount - a.discount
    );
  }, [deals]);

  if (!isOpen || sortedDeals.length === 0) {
    return (
      <div className="bg-[var(--color-background-muted)] rounded-3xl p-6 md:p-8">
        <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
          There are no offers currently available
        </h3>
        <p className="text-[var(--color-text-secondary)] mb-6">
          Download the EatClub app to discover similar venues.
        </p>
        <DownloadButton>DOWNLOAD APP</DownloadButton>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sortedDeals.map(deal => (
        <DealCard key={deal.objectId} deal={deal} />
      ))}
    </div>
  );
}

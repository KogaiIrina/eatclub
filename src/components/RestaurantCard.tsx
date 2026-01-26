import RestaurantImage from './RestaurantImage';
import Link from 'next/link';
import { Restaurant } from '@/types';
import DealTimeText from './DealTimeText';
import { getBestDeal } from '@/lib/utils';
import { OFFER_TYPES } from '@/lib/constants';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantCard({ restaurant }: Props) {
  const bestDeal = getBestDeal(restaurant.deals);

  const hasDineIn = restaurant.deals.some(deal => deal.dineIn);
  const hasTakeaway = restaurant.deals.some(deal => !deal.dineIn);

  return (
    <Link href={`/${restaurant.objectId}`} className="block group">
      <div className="relative overflow-hidden rounded-lg shadow-sm border border-gray-100 hover:border-gray-200 transition-all">

        <div className="relative aspect-[16/9] w-full">
          <RestaurantImage
            src={restaurant.imageLink}
            alt={restaurant.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {bestDeal && (
            <div className="absolute top-4 left-0 bg-[var(--color-accent-rose)] text-white px-3 py-1.5 rounded-r-md shadow-md z-10">
              <div className="font-bold text-lg leading-none">{bestDeal.discount}% off</div>
              <DealTimeText deal={bestDeal} />
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="text-[var(--color-text-secondary)] text-sm mb-2">
            {restaurant.suburb}
          </div>

          <div className="text-sm text-[var(--color-text-secondary)] mb-3 truncate">
            {restaurant.cuisines.join(', ')}
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--color-text-secondary)]">
            {hasDineIn && <span>{OFFER_TYPES.DINE_IN}</span>}
            {hasDineIn && hasTakeaway && <span>•</span>}
            {hasTakeaway && <span>{OFFER_TYPES.TAKEAWAY}</span>}
          </div>
        </div>
      </div>
    </Link>
  )
}


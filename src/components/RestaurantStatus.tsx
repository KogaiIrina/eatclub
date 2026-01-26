import { Restaurant } from '@/types';
import { isRestaurantOpen } from '@/lib/utils';

interface Props {
  restaurant: Restaurant;
}

export default function RestaurantStatus({ restaurant }: Props) {
  const isOpen = isRestaurantOpen(restaurant);

  if (!isOpen) {
    return <p className="text-red-500 font-medium">Closed</p>;
  }

  return (
    <p className="text-lime-600 font-medium">
      Open <span className="text-gray-500 font-normal">Closes at {restaurant.close}</span>
    </p>
  );
}

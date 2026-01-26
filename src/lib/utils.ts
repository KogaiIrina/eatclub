import { Restaurant, Deal } from "@/types";

export function getCurrentMelbourneTime(): string {
  return new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Australia/Melbourne',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
}

export function convertTo24Hour(timeStr: string): string {
  // Handle "3:00pm", "12:00pm", "11:30am"
  const [time, modifier] = timeStr.split(/(am|pm)/i);
  let [hours, minutes] = time.trim().split(':');

  if (hours === '12') {
    hours = '00';
  }

  if (modifier && modifier.toLowerCase() === 'pm') {
    hours = (parseInt(hours, 10) + 12).toString();
  }

  return `${hours.padStart(2, '0')}:${minutes}`;
}

export function filterValidDeals(deals: Deal[]): Deal[] {
  if (!deals || deals.length === 0) return [];

  const currentTime = getCurrentMelbourneTime();

  return deals.filter(deal => {
    if (deal.end) {
      const timeMatches = deal.end.match(/(am|pm)/i);
      const dealEndTime = timeMatches ? convertTo24Hour(deal.end) : deal.end;
      return dealEndTime > currentTime;
    }
    return true;
  });
}

export function getBestDeal(deals: Deal[]): Deal | null {
  const validDeals = filterValidDeals(deals);

  if (validDeals.length === 0) return null;

  return validDeals.reduce((max, deal) =>
    deal.discount > max.discount ? deal : max
    , validDeals[0]);
}

export function getBestDiscount(deals: Deal[]): number {
  const best = getBestDeal(deals);
  return best ? best.discount : 0;
}

export function isRestaurantOpen(restaurant: Restaurant): boolean {
  if (!restaurant.open || !restaurant.close) return true;

  const currentTime = getCurrentMelbourneTime();
  const openTime = convertTo24Hour(restaurant.open);
  const closeTime = convertTo24Hour(restaurant.close);

  if (closeTime < openTime) {
    return currentTime >= openTime || currentTime <= closeTime;
  }

  return currentTime >= openTime && currentTime <= closeTime;
}

export function toggleArrayItem<T>(array: T[], item: T): T[] {
  return array.includes(item)
    ? array.filter(existingItem => existingItem !== item)
    : [...array, item];
}

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { toggleArrayItem } from '@/lib/utils'
import { filterRestaurants } from '@/lib/filter'
import { Deal, Restaurant } from '@/types'

describe('Filtering Integration', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    const date = new Date('2026-01-26T13:00:00+11:00')
    vi.setSystemTime(date)
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  const mockDeals: Deal[] = [
    { objectId: '1', discount: 50, dineIn: true, lightning: true, qtyLeft: 3 },
    { objectId: '2', discount: 30, dineIn: false, lightning: false, qtyLeft: 5 },
    { objectId: '3', discount: 20, dineIn: true, lightning: false, qtyLeft: 2 },
  ]

  const mockRestaurants: Restaurant[] = [
    {
      objectId: 'rest-1',
      name: 'Pizza Palace',
      address1: '123 Main St',
      suburb: 'Melbourne CBD',
      cuisines: ['Italian', 'Pizza'],
      imageLink: 'http://example.com/pizza.jpghttps://dinnerdeal.backendless.com:443/api/e14e5098-2393-6d4a-ff80-f5564e042100/v1/files/restaurant_images/CDB2B42A-248C-EE20-FF45-8D0A8057E200_image_0_1602832133.jpg',
      open: '11:00am',
      close: '10:00pm',
      deals: mockDeals,
    },
    {
      objectId: 'rest-2',
      name: 'Sushi House',
      address1: '456 Oak Ave',
      suburb: 'South Melbourne',
      cuisines: ['Japanese', 'Sushi'],
      imageLink: 'https://dinnerdeal.backendless.com:443/api/e14e5098-2393-6d4a-ff80-f5564e042100/v1/files/restaurant_images/CDB2B42A-248C-EE20-FF45-8D0A8057E200_image_0_1602832133.jpg',
      open: '12:00pm',
      close: '9:00pm',
      deals: [mockDeals[1]],
    },
    {
      objectId: 'rest-3',
      name: 'Burger Joint',
      address1: '789 Elm St',
      suburb: 'Melbourne CBD',
      cuisines: ['American', 'Burgers'],
      imageLink: 'https://dinnerdeal.backendless.com:443/api/e14e5098-2393-6d4a-ff80-f5564e042100/v1/files/restaurant_images/CDB2B42A-248C-EE20-FF45-8D0A8057E200_image_0_1602832133.jpg',
      open: '10:00am',
      close: '11:00pm',
      deals: [mockDeals[0], mockDeals[2]],
    },
  ]

  describe('Sort by Best Deal and Filter Logic', () => {
    it('sorts restaurants by highest discount correctly', () => {
      const filters = { searchTerm: '', cuisines: [], offerTypes: [], suburbs: [] }
      const sortedRestaurants = filterRestaurants(mockRestaurants, filters)

      expect(sortedRestaurants[0].name).toBe('Pizza Palace')
      expect(sortedRestaurants[1].name).toBe('Burger Joint')
      expect(sortedRestaurants[2].name).toBe('Sushi House')
    })
  })

  describe('Filter by Cuisine', () => {
    it('filters restaurants by single cuisine', () => {
      const filters = { searchTerm: '', cuisines: ['Italian'], offerTypes: [], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(1)
      expect(filtered[0].name).toBe('Pizza Palace')
    })

    it('filters restaurants by multiple cuisines (OR logic)', () => {
      const filters = { searchTerm: '', cuisines: ['Italian', 'Japanese'], offerTypes: [], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(2)
      expect(filtered.map(r => r.name)).toContain('Pizza Palace')
      expect(filtered.map(r => r.name)).toContain('Sushi House')
    })
  })

  describe('Filter by Name Search', () => {
    it('filters by partial name match (case-insensitive)', () => {
      const filters = { searchTerm: 'pizza', cuisines: [], offerTypes: [], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(1)
      expect(filtered[0].name).toBe('Pizza Palace')
    })

    it('filters by cuisine in search term', () => {
      const filters = { searchTerm: 'sushi', cuisines: [], offerTypes: [], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(1)
      expect(filtered[0].name).toBe('Sushi House')
    })
  })

  describe('Filter by Suburb', () => {
    it('filters restaurants by single suburb', () => {
      const filters = { searchTerm: '', cuisines: [], offerTypes: [], suburbs: ['Melbourne CBD'] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(2)
      expect(filtered.map(r => r.name)).toContain('Pizza Palace')
      expect(filtered.map(r => r.name)).toContain('Burger Joint')
    })
  })

  describe('Filter by Offer Type', () => {
    it('filters restaurants with dine-in offers', () => {
      const filters = { searchTerm: '', cuisines: [], offerTypes: ['Dine-in'], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(2)
      expect(filtered.map(r => r.name)).toContain('Pizza Palace')
      expect(filtered.map(r => r.name)).toContain('Burger Joint')
    })

    it('filters restaurants with takeaway offers', () => {
      const filters = { searchTerm: '', cuisines: [], offerTypes: ['Takeaway'], suburbs: [] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(2)
      expect(filtered.map(r => r.name)).toContain('Pizza Palace')
      expect(filtered.map(r => r.name)).toContain('Sushi House')
    })
  })

  describe('Combined Filters', () => {
    it('applies name search + suburb filter correctly', () => {
      const filters = { searchTerm: 'palace', cuisines: [], offerTypes: [], suburbs: ['Melbourne CBD'] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(1)
      expect(filtered[0].name).toBe('Pizza Palace')
    })

    it('returns empty when no restaurants match all filters', () => {
      const filters = { searchTerm: 'sushi', cuisines: [], offerTypes: [], suburbs: ['Melbourne CBD'] }
      const filtered = filterRestaurants(mockRestaurants, filters)

      expect(filtered).toHaveLength(0)
    })
  })
})

describe('toggleArrayItem utility', () => {
  it('adds item to empty array', () => {
    const result = toggleArrayItem([], 'Italian')
    expect(result).toEqual(['Italian'])
  })

  it('adds item to existing array', () => {
    const result = toggleArrayItem(['Pizza'], 'Italian')
    expect(result).toEqual(['Pizza', 'Italian'])
  })

  it('removes existing item from array', () => {
    const result = toggleArrayItem(['Pizza', 'Italian'], 'Pizza')
    expect(result).toEqual(['Italian'])
  })

  it('does not mutate original array', () => {
    const original = ['Pizza', 'Italian']
    toggleArrayItem(original, 'Pizza')
    expect(original).toEqual(['Pizza', 'Italian'])
  })
})

import { describe, it, expect } from 'vitest'
import {
  convertTo24Hour,
  filterValidDeals,
  getBestDeal,
  getBestDiscount,
  isRestaurantOpen,
} from '@/lib/utils'
import { Deal, Restaurant } from '@/types'

describe('convertTo24Hour', () => {
  it('converts AM times correctly', () => {
    expect(convertTo24Hour('9:00am')).toBe('09:00')
    expect(convertTo24Hour('11:30am')).toBe('11:30')
  })

  it('converts PM times correctly', () => {
    expect(convertTo24Hour('3:00pm')).toBe('15:00')
    expect(convertTo24Hour('9:30pm')).toBe('21:30')
  })

  it('handles 12:00pm (noon) correctly', () => {
    expect(convertTo24Hour('12:00pm')).toBe('12:00')
  })

  it('handles 12:00am (midnight) correctly', () => {
    expect(convertTo24Hour('12:00am')).toBe('00:00')
  })
})

describe('filterValidDeals', () => {
  const mockDeals: Deal[] = [
    {
      objectId: '1',
      discount: 50,
      dineIn: true,
      lightning: false,
      qtyLeft: 5,
    },
    {
      objectId: '2',
      discount: 30,
      dineIn: false,
      lightning: true,
      qtyLeft: 3,
      end: '11:59pm',
    },
  ]

  it('returns empty array for empty input', () => {
    expect(filterValidDeals([])).toEqual([])
    expect(filterValidDeals(null as unknown as Deal[])).toEqual([])
  })

  it('returns deals without end time as valid', () => {
    const dealsWithoutEnd = [mockDeals[0]]
    const result = filterValidDeals(dealsWithoutEnd)
    expect(result).toHaveLength(1)
    expect(result[0].objectId).toBe('1')
  })
})

describe('getBestDeal', () => {
  const mockDeals: Deal[] = [
    { objectId: '1', discount: 20, dineIn: true, lightning: false, qtyLeft: 1 },
    { objectId: '2', discount: 50, dineIn: true, lightning: true, qtyLeft: 2 },
    { objectId: '3', discount: 30, dineIn: false, lightning: false, qtyLeft: 3 },
  ]

  it('returns null for empty deals array', () => {
    expect(getBestDeal([])).toBeNull()
  })

  it('returns the deal with highest discount', () => {
    const best = getBestDeal(mockDeals)
    expect(best).not.toBeNull()
    expect(best?.discount).toBe(50)
    expect(best?.objectId).toBe('2')
  })
})

describe('getBestDiscount', () => {
  it('returns 0 for empty deals array', () => {
    expect(getBestDiscount([])).toBe(0)
  })

  it('returns the highest discount value', () => {
    const deals: Deal[] = [
      { objectId: '1', discount: 25, dineIn: true, lightning: false, qtyLeft: 1 },
      { objectId: '2', discount: 40, dineIn: true, lightning: true, qtyLeft: 2 },
    ]
    expect(getBestDiscount(deals)).toBe(40)
  })
})

describe('isRestaurantOpen', () => {
  it('returns true if no open/close times provided', () => {
    const restaurant = {
      objectId: '1',
      name: 'Test',
      address1: '123 Main St',
      suburb: 'Test Suburb',
      cuisines: ['Italian'],
      imageLink: '',
      open: '',
      close: '',
      deals: [],
    } as Restaurant

    expect(isRestaurantOpen(restaurant)).toBe(true)
  })
})

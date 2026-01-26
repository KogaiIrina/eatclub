import { describe, it, expect } from 'vitest'
import { DealSchema, RestaurantSchema } from '@/types'

// Raw types for testing (matching original API format)
interface RawDeal {
  objectId: string
  discount: string
  dineIn: string
  lightning: string
  qtyLeft: string
  open?: string
  close?: string
  start?: string
  end?: string
}

interface RawRestaurant {
  objectId: string
  name: string
  address1: string
  suburb: string
  cuisines: string[]
  imageLink: string
  open: string
  close: string
  deals: RawDeal[]
}

describe('DealSchema (normalizeDeal equivalent)', () => {
  it('converts string boolean to actual boolean', () => {
    const rawDeal: RawDeal = {
      objectId: '123',
      discount: '50',
      dineIn: 'true',
      lightning: 'false',
      qtyLeft: '3',
    }

    const normalized = DealSchema.parse(rawDeal)

    expect(normalized.dineIn).toBe(true)
    expect(normalized.lightning).toBe(false)
    expect(typeof normalized.dineIn).toBe('boolean')
    expect(typeof normalized.lightning).toBe('boolean')
  })

  it('converts string numbers to actual numbers', () => {
    const rawDeal: RawDeal = {
      objectId: '123',
      discount: '25',
      dineIn: 'true',
      lightning: 'true',
      qtyLeft: '10',
    }

    const normalized = DealSchema.parse(rawDeal)

    expect(normalized.discount).toBe(25)
    expect(normalized.qtyLeft).toBe(10)
    expect(typeof normalized.discount).toBe('number')
    expect(typeof normalized.qtyLeft).toBe('number')
  })

  it('preserves optional time properties', () => {
    const rawDeal: RawDeal = {
      objectId: '123',
      discount: '30',
      dineIn: 'true',
      lightning: 'false',
      qtyLeft: '5',
      open: '3:00pm',
      close: '9:00pm',
      start: '4:00pm',
      end: '8:00pm',
    }

    const normalized = DealSchema.parse(rawDeal)

    expect(normalized.open).toBe('3:00pm')
    expect(normalized.close).toBe('9:00pm')
    expect(normalized.start).toBe('4:00pm')
    expect(normalized.end).toBe('8:00pm')
  })

  it('converts empty string to 0', () => {
    const rawDeal: RawDeal = {
      objectId: '123',
      discount: '',
      dineIn: 'true',
      lightning: 'true',
      qtyLeft: '',
    }

    const normalized = DealSchema.parse(rawDeal)

    expect(normalized.discount).toBe(0)
    expect(normalized.qtyLeft).toBe(0)
  })

  it('throws on genuinely invalid number strings', () => {
    const rawDeal: RawDeal = {
      objectId: '123',
      discount: 'invalid',
      dineIn: 'true',
      lightning: 'true',
      qtyLeft: '5',
    }

    expect(() => DealSchema.parse(rawDeal)).toThrow()
  })
})

describe('RestaurantSchema (normalizeRestaurant equivalent)', () => {
  it('normalizes all deals within a restaurant', () => {
    const rawRestaurant: RawRestaurant = {
      objectId: 'rest123',
      name: 'Test Restaurant',
      address1: '123 Main St',
      suburb: 'Melbourne',
      cuisines: ['Italian', 'Pizza'],
      imageLink: 'https://dinnerdeal.backendless.com:443/api/e14e5098-2393-6d4a-ff80-f5564e042100/v1/files/restaurant_images/CDB2B42A-248C-EE20-FF45-8D0A8057E200_image_0_1602832133.jpg',
      open: '12:00pm',
      close: '10:00pm',
      deals: [
        {
          objectId: 'deal1',
          discount: '50',
          dineIn: 'true',
          lightning: 'true',
          qtyLeft: '3',
        },
        {
          objectId: 'deal2',
          discount: '25',
          dineIn: 'false',
          lightning: 'false',
          qtyLeft: '5',
        },
      ],
    }

    const normalized = RestaurantSchema.parse(rawRestaurant)

    expect(normalized.deals).toHaveLength(2)
    expect(normalized.deals[0].discount).toBe(50)
    expect(normalized.deals[0].dineIn).toBe(true)
    expect(normalized.deals[1].discount).toBe(25)
    expect(normalized.deals[1].dineIn).toBe(false)
  })

  it('preserves restaurant properties', () => {
    const rawRestaurant: RawRestaurant = {
      objectId: 'rest123',
      name: 'Test Restaurant',
      address1: '123 Main St',
      suburb: 'Melbourne',
      cuisines: ['Italian', 'Pizza'],
      imageLink: 'https://dinnerdeal.backendless.com:443/api/e14e5098-2393-6d4a-ff80-f5564e042100/v1/files/restaurant_images/CDB2B42A-248C-EE20-FF45-8D0A8057E200_image_0_1602832133.jpg',
      open: '12:00pm',
      close: '10:00pm',
      deals: [],
    }

    const normalized = RestaurantSchema.parse(rawRestaurant)

    expect(normalized.name).toBe('Test Restaurant')
    expect(normalized.address1).toBe('123 Main St')
    expect(normalized.suburb).toBe('Melbourne')
    expect(normalized.cuisines).toEqual(['Italian', 'Pizza'])
  })
})

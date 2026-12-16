
import { convertNumber } from './convertNumber'
import { coinObject } from './convertObject'
import { convertDate } from './convertDate'

describe('convertNumber', () => {
  test('formats hundreds correctly', () => {
    expect(convertNumber(100)).toBe('100')
  })

  test('formats zero correctly', () => {
    expect(convertNumber(0)).toBe('0')
  })

  test('formats thousands correctly', () => {
    const spy = jest.spyOn(Number.prototype, 'toLocaleString')
      .mockReturnValue('1,234')

    expect(convertNumber(1234)).toBe('1.23K')

    spy.mockRestore()
  })

  test('formats millions correctly', () => {
    const spy = jest.spyOn(Number.prototype, 'toLocaleString')
      .mockReturnValue('1,234,567')

    expect(convertNumber(1234567)).toBe('1.23M')

    spy.mockRestore()
  })

  test('formats billions correctly', () => {
    const spy = jest.spyOn(Number.prototype, 'toLocaleString')
      .mockReturnValue('1,234,567,890')

    expect(convertNumber(1234567890)).toBe('1.23B')

    spy.mockRestore()
  })

  test('formats trillions correctly', () => {
    const spy = jest.spyOn(Number.prototype, 'toLocaleString')
      .mockReturnValue('1,234,567,890,123')

    expect(convertNumber(1234567890123)).toBe('1.23T')

    spy.mockRestore()
  })
})

describe('coinObject', () => {
  test('maps coin data correctly', () => {
    const setState = jest.fn()

    const data = {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'btc',
      image: { large: 'bitcoin.png' },
      description: { en: 'Digital currency' },
      market_data: {
        price_change_percentage_24h: 2.5,
        total_volume: { usd: 1000 },
        current_price: { usd: 50000 },
        market_cap: { usd: 900000 }
      }
    }

    coinObject(setState, data)

    expect(setState).toHaveBeenCalledWith({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'btc',
      image: 'bitcoin.png',
      desc: 'Digital currency',
      price_change_percentage_24h: 2.5,
      total_volume: 1000,
      current_price: 50000,
      market_cap: 900000
    })
  })

  test('uses default values when optional data is missing', () => {
    const setState = jest.fn()

    coinObject(setState, {
      market_data: {}
    })

    expect(setState).toHaveBeenCalledWith({
      id: '',
      name: '',
      symbol: '',
      image: '',
      desc: 'Description not available.',
      price_change_percentage_24h: 0,
      total_volume: 0,
      current_price: 0,
      market_cap: 0
    })
  })

  test('does not update state when coin data is invalid', () => {
    const setState = jest.fn()
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})

    coinObject(setState, null)

    expect(setState).not.toHaveBeenCalled()

    consoleSpy.mockRestore()
  })
})

describe('convertDate', () => {
  test('converts a date into day/month format', () => {
    const date = new Date(2026, 0, 15)

    expect(convertDate(date.getTime())).toBe('15/1')
  })

  test('converts another date correctly', () => {
    const date = new Date(2026, 11, 5)

    expect(convertDate(date.getTime())).toBe('5/12')
  })
})

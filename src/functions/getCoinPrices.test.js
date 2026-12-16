
jest.mock('axios', () => ({
  get: jest.fn(),
}))

import axios from 'axios'
import { getCoinPrices } from './getCoinPrices'

describe('getCoinPrices function', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('fetches and returns coin prices successfully', async () => {
    const mockPrices = [
      [1700000000000, 30000],
      [1700086400000, 31000],
    ]

    axios.get.mockResolvedValue({
      data: {
        prices: mockPrices,
        market_caps: [],
        total_volumes: [],
      },
    })

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await getCoinPrices('bitcoin', '7', 'prices')

    expect(axios.get).toHaveBeenCalledWith(
      'https://api.coingecko.com/api/v3/coins/bitcoin/market_chart?vs_currency=usd&days=7&interval=daily'
    )

    expect(result).toEqual(mockPrices)

    expect(consoleSpy).toHaveBeenCalledWith(
      'prices>> ',
      mockPrices
    )

    consoleSpy.mockRestore()
  })

  test('returns market caps when requested', async () => {
    const mockMarketCaps = [
      [1700000000000, 500000000000],
    ]

    axios.get.mockResolvedValue({
      data: {
        prices: [],
        market_caps: mockMarketCaps,
      },
    })

    const result = await getCoinPrices(
      'bitcoin',
      '30',
      'market_caps'
    )

    expect(result).toEqual(mockMarketCaps)
  })

  test('logs an error when API request fails', async () => {
    const mockError = new Error('Network connection failed')

    axios.get.mockRejectedValue(mockError)

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await getCoinPrices('bitcoin', '7', 'prices')

    expect(result).toBeUndefined()
    expect(consoleSpy).toHaveBeenCalledWith(mockError)

    consoleSpy.mockRestore()
  })
})

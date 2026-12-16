
jest.mock('axios', () => ({
  get: jest.fn(),
}))

import axios from 'axios'
import { get100Coins } from './get100Coins'

describe('get100Coins function', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('fetches and returns coins successfully', async () => {
    const mockCoins = [
      { id: 'bitcoin', name: 'Bitcoin' },
      { id: 'ethereum', name: 'Ethereum' },
    ]

    axios.get.mockResolvedValue({
      data: mockCoins,
    })

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await get100Coins()

    expect(axios.get).toHaveBeenCalledTimes(1)
    expect(result).toEqual(mockCoins)
    expect(consoleSpy).toHaveBeenCalledWith(
      'Coins fetched successfully:',
      mockCoins
    )

    consoleSpy.mockRestore()
  })

  test('returns empty array when API responds with an error', async () => {
    axios.get.mockRejectedValue({
      response: { status: 429 },
    })

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await get100Coins()

    expect(result).toEqual([])
    expect(consoleSpy).toHaveBeenCalledWith(
      'CoinGecko API error:',
      429
    )

    consoleSpy.mockRestore()
  })

  test('returns empty array when network error occurs', async () => {
    axios.get.mockRejectedValue(
      new Error('Network connection failed')
    )

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await get100Coins()

    expect(result).toEqual([])
    expect(consoleSpy).toHaveBeenCalledWith(
      'Network error:',
      'Network connection failed'
    )

    consoleSpy.mockRestore()
  })
})


jest.mock('axios', () => ({
  get: jest.fn(),
}))

import axios from 'axios'
import { getCoinData } from './getCoinData'

describe('getCoinData function', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('fetches and returns coin data successfully', async () => {
    const mockCoin = {
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'btc',
    }

    axios.get.mockResolvedValue({
      data: mockCoin,
    })

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await getCoinData('bitcoin')

    expect(axios.get).toHaveBeenCalledWith(
      'https://api.coingecko.com/api/v3/coins/bitcoin'
    )
    expect(result).toEqual(mockCoin)

    expect(consoleSpy).toHaveBeenCalledWith(
      'bitcoin data fetched successfully'
    )

    consoleSpy.mockRestore()
  })

  test('returns null when API responds with an error', async () => {
    axios.get.mockRejectedValue({
      response: {
        status: 404,
      },
    })

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await getCoinData('bitcoin')

    expect(result).toBeNull()

    expect(consoleSpy).toHaveBeenCalledWith(
      'Failed to fetch bitcoin:',
      404
    )

    consoleSpy.mockRestore()
  })

  test('returns null when network error occurs', async () => {
    axios.get.mockRejectedValue(
      new Error('Network connection failed')
    )

    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const result = await getCoinData('bitcoin')

    expect(result).toBeNull()

    expect(consoleSpy).toHaveBeenCalledWith(
      'Network error for bitcoin:',
      'Network connection failed'
    )

    consoleSpy.mockRestore()
  })
})


import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import ComparePage from './ComparePage'

import { getCoinData } from '../functions/getCoinData'
import { getCoinPrices } from '../functions/getCoinPrices'
import { coinObject } from '../functions/convertObject'
import { settingChartData } from '../functions/settingChartData'

jest.mock('../functions/getCoinData', () => ({
  getCoinData: jest.fn(),
}))

jest.mock('../functions/getCoinPrices', () => ({
  getCoinPrices: jest.fn(),
}))

jest.mock('../functions/convertObject', () => ({
  coinObject: jest.fn((setState, data) => setState(data)),
}))

jest.mock('../functions/settingChartData', () => ({
  settingChartData: jest.fn((setState) =>
    setState({
      labels: ['Day 1'],
      datasets: [{ label: 'Crypto 1' }, { label: 'Crypto 2' }],
    })
  ),
}))

jest.mock('../components/Common/Header', () => {
  return function MockHeader() {
    return <div>Header</div>
  }
})

jest.mock('../components/Common/Loader', () => {
  return function MockLoader() {
    return <div>Loading...</div>
  }
})

jest.mock('../components/Compare/SelectCoins', () => {
  return function MockSelectCoins({
    crypto1,
    crypto2,
    handleCoinChange,
  }) {
    return (
      <div>
        <select
          data-testid="coin1-select"
          value={crypto1}
          onChange={(event) => handleCoinChange(event, false)}
        >
          <option value="bitcoin">Bitcoin</option>
          <option value="dogecoin">Dogecoin</option>
        </select>

        <select
          data-testid="coin2-select"
          value={crypto2}
          onChange={(event) => handleCoinChange(event, true)}
        >
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>
      </div>
    )
  }
})

jest.mock('../components/Coin/SelectDays/index', () => {
  return function MockSelectDays({ days, handleDaysChange }) {
    return (
      <select
        data-testid="days-select"
        value={days}
        onChange={handleDaysChange}
      >
        <option value={30}>30</option>
        <option value={60}>60</option>
        <option value={90}>90</option>
      </select>
    )
  }
})

jest.mock('../components/Coin/PriceType', () => {
  return function MockTogglePriceType({
    priceType,
    handlePriceTypeChange,
  }) {
    return (
      <div>
        <span data-testid="price-type">{priceType}</span>
        <button onClick={(event) => handlePriceTypeChange(event, 'market_caps')}>
          Market Caps
        </button>
        <button onClick={(event) => handlePriceTypeChange(event, null)}>
          No Change
        </button>
      </div>
    )
  }
})

jest.mock('../components/Dashboard/List', () => {
  return function MockList({ coin }) {
    return <div data-testid="coin-list">{coin.name || 'No coin'}</div>
  }
})

jest.mock('../components/Coin/CoinInfo', () => {
  return function MockCoinInfo({ heading }) {
    return <div data-testid="coin-info">{heading}</div>
  }
})

jest.mock('../components/Coin/LineChart', () => {
  return function MockLineChart({ chartData, priceType, multiAxis }) {
    return (
      <div data-testid="line-chart">
        {priceType} - {String(multiAxis)} - {chartData.datasets.length}
      </div>
    )
  }
})

const mockCoin = (id) => ({
  id,
  name: id.charAt(0).toUpperCase() + id.slice(1),
  desc: `${id} description`,
})

const mockPrices = [
  [1700000000000, 50000],
  [1700001000000, 51000],
]

describe('ComparePage', () => {
  beforeEach(() => {
    jest.clearAllMocks()

    getCoinData.mockImplementation(async (id) => mockCoin(id))
    getCoinPrices.mockResolvedValue(mockPrices)
  })

  test('displays loading initially', () => {
    getCoinData.mockReturnValue(new Promise(() => {}))

    render(<ComparePage />)

    expect(screen.getByText('Loading...')).toBeTruthy()
  })

  test('displays both coins after successful API response', async () => {
    render(<ComparePage />)

    expect(await screen.findByText('Bitcoin')).toBeTruthy()
    expect(screen.getByText('Ethereum')).toBeTruthy()

    expect(getCoinData).toHaveBeenCalledWith('bitcoin')
    expect(getCoinData).toHaveBeenCalledWith('ethereum')

    expect(settingChartData).toHaveBeenCalledWith(
      expect.any(Function),
      mockPrices,
      mockPrices
    )
  })

test('displays comparison chart with two datasets', async () => {
  render(<ComparePage />)

  expect(await screen.findByText('Bitcoin')).toBeTruthy()
  expect(screen.getByText('Ethereum')).toBeTruthy()

  await waitFor(() => {
    expect(settingChartData).toHaveBeenCalledWith(
      expect.any(Function),
      mockPrices,
      mockPrices
    )
  })

  expect(screen.getByTestId('line-chart').textContent).toContain(
    'prices - true'
  )
})

  test('handles missing coin data', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})

    getCoinData.mockImplementation(async (id) =>
      id === 'ethereum' ? null : mockCoin(id)
    )

    render(<ComparePage />)

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).toBeNull()
    })

    expect(consoleSpy).toHaveBeenCalledWith(
      'Unable to fetch comparison coin data.'
    )
    expect(getCoinPrices).not.toHaveBeenCalled()

    consoleSpy.mockRestore()
  })

  test('handles unavailable price history', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    getCoinPrices.mockResolvedValue([])

    render(<ComparePage />)

    expect(await screen.findByText('Bitcoin')).toBeTruthy()

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        'Price history data is unavailable.'
      )
    })

    expect(settingChartData).not.toHaveBeenCalled()

    consoleSpy.mockRestore()
  })

  test('handles API errors', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    getCoinData.mockRejectedValue(new Error('API failed'))

    render(<ComparePage />)

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).toBeNull()
    })

    expect(consoleSpy).toHaveBeenCalledWith(
      'Error fetching comparison data:',
      expect.any(Error)
    )

    consoleSpy.mockRestore()
  })

  test('updates price history when days are changed', async () => {
    render(<ComparePage />)

    await screen.findByText('Bitcoin')

    fireEvent.change(screen.getByTestId('days-select'), {
      target: { value: '30' },
    })

    await waitFor(() => {
      expect(getCoinPrices).toHaveBeenCalledWith('bitcoin', '30', 'prices')
      expect(getCoinPrices).toHaveBeenCalledWith('ethereum', '30', 'prices')
    })
  })

  test('updates price type when selected', async () => {
    render(<ComparePage />)

    await screen.findByText('Bitcoin')

    fireEvent.click(screen.getByText('Market Caps'))

    await waitFor(() => {
      expect(screen.getByTestId('price-type').textContent).toBe('market_caps')
      expect(getCoinPrices).toHaveBeenCalledWith(
        'bitcoin',
        60,
        'market_caps'
      )
    })
  })

  test('does not change price type when new type is null', async () => {
    render(<ComparePage />)

    await screen.findByText('Bitcoin')

    fireEvent.click(screen.getByText('No Change'))

    expect(screen.getByTestId('price-type').textContent).toBe('prices')
  })

  test('updates the first selected coin', async () => {
    render(<ComparePage />)

    await screen.findByText('Bitcoin')

    fireEvent.change(screen.getByTestId('coin1-select'), {
      target: { value: 'dogecoin' },
    })

    expect(await screen.findByText('Dogecoin')).toBeTruthy()

    await waitFor(() => {
      expect(getCoinData).toHaveBeenCalledWith('dogecoin')
    })
  })

  test('updates the second selected coin', async () => {
    render(<ComparePage />)

    await screen.findByText('Bitcoin')

    fireEvent.change(screen.getByTestId('coin2-select'), {
      target: { value: 'solana' },
    })

    expect(await screen.findByText('Solana')).toBeTruthy()

    await waitFor(() => {
      expect(getCoinData).toHaveBeenCalledWith('solana')
    })
  })
})

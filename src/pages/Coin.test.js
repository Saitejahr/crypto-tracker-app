
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useParams } from 'react-router-dom'
import CoinPage from './Coin'

import { getCoinData } from '../functions/getCoinData'
import { getCoinPrices } from '../functions/getCoinPrices'
import { settingChartData } from '../functions/settingChartData'

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useParams: jest.fn(),
}))

jest.mock('../components/Common/Header/index', () => {
  const React = require('react')
  return () => React.createElement('div', null, 'Header')
})

jest.mock('../components/Common/Loader', () => {
  const React = require('react')
  return () => React.createElement('div', null, 'Loading...')
})

jest.mock('../components/Dashboard/List/index', () => {
  const React = require('react')
  return ({ coin }) =>
    React.createElement('div', null, `Coin List: ${coin.name}`)
})

jest.mock('../components/Coin/CoinInfo', () => {
  const React = require('react')
  return ({ heading, desc }) =>
    React.createElement(
      'div',
      null,
      `Coin Info: ${heading} - ${desc}`
    )
})

jest.mock('../components/Coin/LineChart/index', () => {
  const React = require('react')
  return ({ priceType }) =>
    React.createElement('div', null, `Chart: ${priceType}`)
})

jest.mock('../components/Coin/SelectDays', () => {
  const React = require('react')
  return ({ handleDaysChange }) =>
    React.createElement(
      'button',
      {
        onClick: () => handleDaysChange({ target: { value: '30' } }),
      },
      'Set 30 days'
    )
})

jest.mock('../components/Coin/PriceType', () => {
  const React = require('react')
  return ({ handlePriceTypeChange }) =>
    React.createElement(
      'button',
      {
        onClick: () => handlePriceTypeChange(null, 'market_caps'),
      },
      'Set Market Cap'
    )
})

jest.mock('../functions/getCoinData', () => ({
  getCoinData: jest.fn(),
}))

jest.mock('../functions/getCoinPrices', () => ({
  getCoinPrices: jest.fn(),
}))

jest.mock('../functions/settingChartData', () => ({
  settingChartData: jest.fn((setChartData, prices) =>
    setChartData({ prices })
  ),
}))

const mockCoin = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: {
    large: 'bitcoin.png',
  },
  description: {
    en: 'Bitcoin cryptocurrency information',
  },
  market_data: {
    price_change_percentage_24h: 5.25,
    total_volume: {
      usd: 250000,
    },
    current_price: {
      usd: 50000,
    },
    market_cap: {
      usd: 1000000,
    },
  },
}

describe('Coin Page component', () => {
  beforeEach(() => {
    jest.clearAllMocks()

    useParams.mockReturnValue({ id: 'bitcoin' })

    getCoinData.mockResolvedValue(mockCoin)
    getCoinPrices.mockResolvedValue([[100, 200]])
  })

  test('displays header and loading state initially', () => {
    getCoinData.mockReturnValue(new Promise(() => {}))

    render(<CoinPage />)

    expect(screen.getByText('Header')).toBeTruthy()
    expect(screen.getByText('Loading...')).toBeTruthy()
  })

  test('loads and displays coin information successfully', async () => {
    render(<CoinPage />)

    expect(await screen.findByText('Coin List: Bitcoin')).toBeTruthy()

    expect(
      screen.getByText(
        'Coin Info: Bitcoin - Bitcoin cryptocurrency information'
      )
    ).toBeTruthy()

    expect(getCoinData).toHaveBeenCalledWith('bitcoin')
    expect(getCoinPrices).toHaveBeenCalledWith(
      'bitcoin',
      60,
      'prices'
    )
  })

  test('loads chart data when prices are available', async () => {
    render(<CoinPage />)

    await screen.findByText('Chart: prices')

    await waitFor(() => {
      expect(settingChartData).toHaveBeenCalled()
    })
  })

  test('displays error message when coin data is empty', async () => {
    getCoinData.mockResolvedValue(null)

    render(<CoinPage />)

    expect(
      await screen.findByText(
        'Unable to load coin data. Please try again.'
      )
    ).toBeTruthy()
  })

  test('handles API errors', async () => {
    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    getCoinData.mockRejectedValue(new Error('API error'))

    render(<CoinPage />)

    expect(
      await screen.findByText(
        'Unable to load coin data. Please try again.'
      )
    ).toBeTruthy()

    expect(consoleSpy).toHaveBeenCalled()

    consoleSpy.mockRestore()
  })

  test('handles empty chart price data', async () => {
    getCoinPrices.mockResolvedValue([])

    render(<CoinPage />)

    expect(await screen.findByText('Coin List: Bitcoin')).toBeTruthy()

    expect(settingChartData).not.toHaveBeenCalled()
  })

  test('changes chart days when selected', async () => {
    render(<CoinPage />)

    await screen.findByText('Coin List: Bitcoin')

    fireEvent.click(screen.getByRole('button', { name: 'Set 30 days' }))

    await waitFor(() => {
      expect(getCoinPrices).toHaveBeenCalledWith(
        'bitcoin',
        '30',
        'prices'
      )
    })
  })

  test('changes chart price type when selected', async () => {
    render(<CoinPage />)

    await screen.findByText('Coin List: Bitcoin')

    fireEvent.click(
      screen.getByRole('button', { name: 'Set Market Cap' })
    )

    await waitFor(() => {
      expect(getCoinPrices).toHaveBeenCalledWith(
        'bitcoin',
        60,
        'market_caps'
      )
    })

    expect(await screen.findByText('Chart: market_caps')).toBeTruthy()
  })
})

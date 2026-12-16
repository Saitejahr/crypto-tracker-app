
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import List from './index'

import { saveItemToWatchlist } from '../../../functions/saveItemToWatchlist'
import { removeItemToWatchlist } from '../../../functions/removeItemToWatchlist'

jest.mock('@mui/material', () => ({
  Tooltip: ({ children }) => children,
}))

jest.mock('framer-motion', () => {
  const React = require('react')

  return {
    motion: {
      tr: ({ children, className }) =>
        React.createElement('tr', { className }, children),
    },
  }
})

jest.mock('@mui/icons-material/TrendingUpRounded', () => {
  return function MockTrendingUp() {
    return <span>Trending Up</span>
  }
})

jest.mock('@mui/icons-material/TrendingDownRounded', () => {
  return function MockTrendingDown() {
    return <span>Trending Down</span>
  }
})

jest.mock('@mui/icons-material/StarOutline', () => {
  return function MockStarOutline() {
    return <span>Outline Star</span>
  }
})

jest.mock('@mui/icons-material/Star', () => {
  return function MockStar() {
    return <span>Filled Star</span>
  }
})

jest.mock('../../../functions/saveItemToWatchlist', () => ({
  saveItemToWatchlist: jest.fn(),
}))

jest.mock('../../../functions/removeItemToWatchlist', () => ({
  removeItemToWatchlist: jest.fn(),
}))

const mockCoin = {
  id: 'bitcoin',
  image: 'bitcoin.png',
  name: 'Bitcoin',
  symbol: 'btc',
  price_change_percentage_24h: 5.25,
  current_price: 50000,
  total_volume: 25000000,
  market_cap: 900000000,
}

const renderList = (coin = mockCoin, delay = 0) => {
  return render(
    <MemoryRouter>
      <table>
        <tbody>
          <List coin={coin} delay={delay} />
        </tbody>
      </table>
    </MemoryRouter>
  )
}

describe('Dashboard List component', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()

    removeItemToWatchlist.mockImplementation((event, id, setIsCoinAdded) => {
      setIsCoinAdded(false)
    })
  })

  test('renders coin information', () => {
    const { container } = renderList()

    expect(screen.getByText('Bitcoin')).toBeTruthy()
    expect(screen.getByText('btc')).toBeTruthy()
    expect(screen.getByText('5.25 %')).toBeTruthy()
    expect(screen.getByText('Trending Up')).toBeTruthy()
    expect(container.querySelector('a[href="/coin/bitcoin"]')).toBeTruthy()
  })

  test('renders current price and volume', () => {
    renderList()

    expect(screen.getByText('$50,000')).toBeTruthy()
    expect(screen.getByText('2,50,00,000')).toBeTruthy()
  })

  test('renders negative price change with red styling', () => {
    const negativeCoin = {
      ...mockCoin,
      price_change_percentage_24h: -3.5,
    }

    const { container } = renderList(negativeCoin)

    expect(screen.getByText('-3.50 %')).toBeTruthy()
    expect(screen.getByText('Trending Down')).toBeTruthy()
    expect(container.querySelector('.chip-red')).toBeTruthy()
    expect(container.querySelector('.watchlist-icon-red')).toBeTruthy()
  })

  test('renders zero price change as positive styling', () => {
    const zeroCoin = {
      ...mockCoin,
      price_change_percentage_24h: 0,
    }

    const { container } = renderList(zeroCoin)

    expect(screen.getByText('0.00 %')).toBeTruthy()
    expect(screen.getByText('Trending Up')).toBeTruthy()
    expect(container.querySelector('.chip-red')).toBeNull()
  })

  test('returns null when coin is missing', () => {
    const { container } = renderList(null)

    expect(container.querySelector('tr')).toBeNull()
  })

  test('returns null when coin ID is missing', () => {
    const { container } = renderList({ name: 'Bitcoin' })

    expect(container.querySelector('tr')).toBeNull()
  })

  test('shows outline star when coin is not in watchlist', () => {
    renderList()

    expect(screen.getByText('Outline Star')).toBeTruthy()
  })

  test('adds coin to watchlist when star is clicked', () => {
    const { container } = renderList()

    fireEvent.click(container.querySelector('.watchlist-icon'))

    expect(saveItemToWatchlist).toHaveBeenCalledTimes(1)
    expect(saveItemToWatchlist.mock.calls[0][1]).toBe('bitcoin')
    expect(screen.getByText('Filled Star')).toBeTruthy()
  })

  test('shows filled star when coin is already in watchlist', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin']))

    renderList()

    expect(screen.getByText('Filled Star')).toBeTruthy()
  })

  test('removes coin from watchlist when filled star is clicked', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin']))

    const { container } = renderList()

    fireEvent.click(container.querySelector('.watchlist-icon'))

    expect(removeItemToWatchlist).toHaveBeenCalledTimes(1)
    expect(removeItemToWatchlist.mock.calls[0][1]).toBe('bitcoin')
    expect(screen.getByText('Outline Star')).toBeTruthy()
  })
})


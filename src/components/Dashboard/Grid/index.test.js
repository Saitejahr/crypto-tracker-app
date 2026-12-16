
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Grid from './index'
import { saveItemToWatchlist } from '../../../functions/saveItemToWatchlist'
import { removeItemToWatchlist } from '../../../functions/removeItemToWatchlist'

jest.mock('../../../functions/saveItemToWatchlist', () => ({
  saveItemToWatchlist: jest.fn(),
}))

jest.mock('../../../functions/removeItemToWatchlist', () => ({
  removeItemToWatchlist: jest.fn(),
}))

jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, initial, whileInView, transition, ...props }) => (
      <div {...props}>{children}</div>
    ),
  },
}))

const coin = {
  id: 'bitcoin',
  name: 'Bitcoin',
  symbol: 'btc',
  image: 'bitcoin.png',
  price_change_percentage_24h: 5.25,
  current_price: 50000,
  total_volume: 250000,
  market_cap: 1000000,
}

const renderGrid = (coinData = coin) =>
  render(
    <MemoryRouter>
      <Grid coin={coinData} delay={0.2} />
    </MemoryRouter>
  )

describe('Dashboard Grid component', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
  })

  test('displays coin information', () => {
    renderGrid()

    expect(screen.getByText('Bitcoin')).toBeTruthy()
    expect(screen.getByText('btc')).toBeTruthy()
    expect(screen.getByText('$50,000')).toBeTruthy()
    expect(screen.getByText(/Total Volume :/)).toBeTruthy()
expect(screen.getByText(/Market Cap :/)).toBeTruthy()
  })

  test('displays positive price movement', () => {
    renderGrid()

    expect(screen.getByText('5.25 %')).toBeTruthy()
    expect(document.querySelector('.chip-red')).toBeNull()
  })

  test('displays negative price movement', () => {
    renderGrid({
      ...coin,
      price_change_percentage_24h: -3.5,
    })

    expect(screen.getByText('-3.50 %')).toBeTruthy()
    expect(document.querySelector('.chip-red')).not.toBeNull()
  })

  test('adds coin to watchlist when star is clicked', () => {
    renderGrid()

    fireEvent.click(
      screen.getByRole('button', { name: 'Add to watchlist' })
    )

    expect(saveItemToWatchlist).toHaveBeenCalled()
    expect(
      screen.getByRole('button', { name: 'Remove from watchlist' })
    ).toBeTruthy()
  })

  test('removes coin from watchlist when already added', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin']))

    renderGrid()

    fireEvent.click(
      screen.getByRole('button', { name: 'Remove from watchlist' })
    )

    expect(removeItemToWatchlist).toHaveBeenCalled()
  })

  test('links to the coin details page', () => {
    renderGrid()

    expect(screen.getByRole('link').getAttribute('href')).toBe(
      '/coin/bitcoin'
    )
  })
})

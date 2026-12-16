
import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import Watchlist from './Watchlist'
import { get100Coins } from './../functions/get100Coins'

jest.mock('../components/Common/Header', () => {
  return function MockHeader() {
    return <header>Header Component</header>
  }
})

jest.mock('../components/Common/Button/button', () => {
  return function MockButton({ text }) {
    return <button>{text}</button>
  }
})

jest.mock('./../components/Dashboard/Tabs/index', () => {
  return function MockTabs({ coins }) {
    return (
      <div data-testid="watchlist-tabs">
        {coins.map((coin) => (
          <div key={coin.id}>{coin.name}</div>
        ))}
      </div>
    )
  }
})

jest.mock('./../functions/get100Coins', () => ({
  get100Coins: jest.fn(),
}))

const mockCoins = [
  { id: 'bitcoin', name: 'Bitcoin' },
  { id: 'ethereum', name: 'Ethereum' },
  { id: 'solana', name: 'Solana' },
]

describe('Watchlist component', () => {
  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
    get100Coins.mockResolvedValue(mockCoins)
  })

  test('displays empty watchlist message', () => {
    render(<Watchlist />)

    expect(
      screen.getByText('Sorry, No Items In The Watchlist.')
    ).toBeTruthy()

    expect(screen.getByText('Header Component')).toBeTruthy()
    expect(get100Coins).not.toHaveBeenCalled()
  })

  test('displays Dashboard button when watchlist is empty', () => {
    render(<Watchlist />)

    const dashboardButton = screen.getByRole('button', {
      name: 'Dashboard',
    })

    expect(dashboardButton).toBeTruthy()
    expect(dashboardButton.parentElement.getAttribute('href')).toBe(
      '/dashboard'
    )
  })

  test('fetches and displays saved watchlist coins', async () => {
    localStorage.setItem(
      'watchlist',
      JSON.stringify(['bitcoin', 'ethereum'])
    )

    render(<Watchlist />)

    expect(await screen.findByText('Bitcoin')).toBeTruthy()
    expect(screen.getByText('Ethereum')).toBeTruthy()
    expect(get100Coins).toHaveBeenCalledTimes(1)
  })

  test('displays only saved coins', async () => {
    localStorage.setItem(
      'watchlist',
      JSON.stringify(['bitcoin'])
    )

    render(<Watchlist />)

    expect(await screen.findByText('Bitcoin')).toBeTruthy()
    expect(screen.queryByText('Ethereum')).toBeNull()
    expect(screen.queryByText('Solana')).toBeNull()
  })

  test('handles invalid localStorage JSON', () => {
    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    localStorage.setItem('watchlist', 'invalid-json')

    render(<Watchlist />)

    expect(
      screen.getByText('Sorry, No Items In The Watchlist.')
    ).toBeTruthy()

    expect(consoleSpy).toHaveBeenCalledWith(
      'Error reading watchlist:',
      expect.any(Error)
    )

    expect(get100Coins).not.toHaveBeenCalled()

    consoleSpy.mockRestore()
  })

  test('handles API errors', async () => {
    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    localStorage.setItem(
      'watchlist',
      JSON.stringify(['bitcoin'])
    )

    get100Coins.mockRejectedValue(new Error('API error'))

    render(<Watchlist />)

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error fetching watchlist data:',
        expect.any(Error)
      )
    })

    consoleSpy.mockRestore()
  })

  test('handles an empty API response', async () => {
    localStorage.setItem(
      'watchlist',
      JSON.stringify(['bitcoin'])
    )

    get100Coins.mockResolvedValue(null)

    render(<Watchlist />)

    await waitFor(() => {
      expect(get100Coins).toHaveBeenCalledTimes(1)
    })

    expect(screen.getByTestId('watchlist-tabs')).toBeTruthy()
    expect(screen.queryByText('Bitcoin')).toBeNull()
  })
})

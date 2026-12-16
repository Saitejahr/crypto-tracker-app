
import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import DashboardPage from './Dashboard'
import { get100Coins } from '../functions/get100Coins'

jest.mock('../functions/get100Coins', () => ({
  get100Coins: jest.fn(),
}))

jest.mock('./../components/Common/Header/index', () => {
  return function MockHeader() {
    return <div>Header</div>
  }
})

jest.mock('./../components/Common/Footer', () => {
  return function MockFooter() {
    return <div>Footer</div>
  }
})

jest.mock('./../components/Common/BackToTop/index', () => {
  return function MockBackToTop() {
    return <div>Back To Top</div>
  }
})

jest.mock('./../components/Common/Loader', () => {
  return function MockLoader() {
    return <div>Loading...</div>
  }
})

jest.mock('./../components/Dashboard/Search', () => {
  return function MockSearch({ search, onSearchChange }) {
    return (
      <input
        data-testid="search-input"
        value={search}
        onChange={onSearchChange}
        placeholder="Search coins"
      />
    )
  }
})

jest.mock('./../components/Dashboard/Tabs/index', () => {
  return function MockTabs({ coins }) {
    return (
      <div data-testid="coin-list">
        {coins.map((coin) => (
          <div key={coin.id}>{coin.name} - {coin.symbol}</div>
        ))}
      </div>
    )
  }
})

jest.mock('./../components/Dashboard/Pagination', () => {
  return function MockPagination({ page, handlePageChange }) {
    return (
      <div>
        <span data-testid="current-page">{page}</span>
        <button onClick={() => handlePageChange(null, 2)}>
          Next Page
        </button>
      </div>
    )
  }
})

jest.mock('react-toastify', () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
}))

const mockCoins = Array.from({ length: 15 }, (_, index) => ({
  id: `coin-${index + 1}`,
  name: `Coin ${index + 1}`,
  symbol: `coin${index + 1}`,
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('displays loading initially', () => {
    get100Coins.mockReturnValue(new Promise(() => {}))

    render(<DashboardPage />)

    expect(screen.getByText('Loading...')).toBeTruthy()
  })

  test('displays coins after successful API response', async () => {
    get100Coins.mockResolvedValue(mockCoins)

    render(<DashboardPage />)

    expect(await screen.findByText('Coin 1 - coin1')).toBeTruthy()
    expect(screen.getByText('Coin 10 - coin10')).toBeTruthy()
    expect(screen.queryByText('Coin 11 - coin11')).toBeNull()
    expect(screen.getByTestId('toast-container')).toBeTruthy()
  })

  test('searches coins by name', async () => {
    get100Coins.mockResolvedValue(mockCoins)

    render(<DashboardPage />)

    await screen.findByText('Coin 1 - coin1')

    fireEvent.change(screen.getByTestId('search-input'), {
      target: { value: 'Coin 12' },
    })

    expect(screen.getByText('Coin 12 - coin12')).toBeTruthy()
    expect(screen.queryByText('Coin 1 - coin1')).toBeNull()
    expect(screen.queryByText('Coin 11 - coin11')).toBeNull()
  })

  test('searches coins by symbol', async () => {
    get100Coins.mockResolvedValue(mockCoins)

    render(<DashboardPage />)

    await screen.findByText('Coin 1 - coin1')

    fireEvent.change(screen.getByTestId('search-input'), {
      target: { value: 'coin15' },
    })

    expect(screen.getByText('Coin 15 - coin15')).toBeTruthy()
    expect(screen.queryByText('Coin 1 - coin1')).toBeNull()
  })

  test('changes pagination and displays next page coins', async () => {
    get100Coins.mockResolvedValue(mockCoins)

    render(<DashboardPage />)

    await screen.findByText('Coin 1 - coin1')

    fireEvent.click(screen.getByText('Next Page'))

    expect(screen.getByTestId('current-page').textContent).toBe('2')
    expect(screen.getByText('Coin 11 - coin11')).toBeTruthy()
    expect(screen.queryByText('Coin 1 - coin1')).toBeNull()
  })

  test('hides pagination when searching', async () => {
    get100Coins.mockResolvedValue(mockCoins)

    render(<DashboardPage />)

    await screen.findByText('Coin 1 - coin1')

    fireEvent.change(screen.getByTestId('search-input'), {
      target: { value: 'Coin 12' },
    })

    expect(screen.queryByText('Next Page')).toBeNull()
  })

  test('handles empty API response', async () => {
    get100Coins.mockResolvedValue(null)

    render(<DashboardPage />)

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).toBeNull()
    })

    expect(screen.getByTestId('coin-list').children.length).toBe(0)
  })

  test('handles API errors', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})
    get100Coins.mockRejectedValue(new Error('API failed'))

    render(<DashboardPage />)

    await waitFor(() => {
      expect(screen.queryByText('Loading...')).toBeNull()
    })

    expect(consoleSpy).toHaveBeenCalledWith(
      'Error fetching coins:',
      expect.any(Error)
    )

    consoleSpy.mockRestore()
  })
})

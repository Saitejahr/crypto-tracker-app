
import React from 'react'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
import SelectCoins from './index'
import { get100Coins } from './../../../functions/get100Coins'

jest.mock('./../../../functions/get100Coins', () => ({
  get100Coins: jest.fn(),
}))

const mockCoins = [
  { id: 'bitcoin', name: 'Bitcoin' },
  { id: 'ethereum', name: 'Ethereum' },
  { id: 'solana', name: 'Solana' },
]

describe('SelectCoins component', () => {
  const handleCoinChange = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
    get100Coins.mockResolvedValue(mockCoins)
  })

  test('shows disabled dropdowns while coins are loading', async () => {
    let resolveCoins

    get100Coins.mockReturnValue(
      new Promise((resolve) => {
        resolveCoins = resolve
      })
    )

    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = screen.getAllByRole('button')

    expect(dropdowns).toHaveLength(2)
    expect(dropdowns[0].getAttribute('aria-disabled')).toBe('true')
    expect(dropdowns[1].getAttribute('aria-disabled')).toBe('true')

    await act(async () => {
      resolveCoins(mockCoins)
    })

    await waitFor(() => {
      expect(dropdowns[0].getAttribute('aria-disabled')).not.toBe('true')
      expect(dropdowns[1].getAttribute('aria-disabled')).not.toBe('true')
    })
  })

  test('loads and displays coin options', async () => {
    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = await screen.findAllByRole('button')

    await waitFor(() => {
      expect(dropdowns[0].getAttribute('aria-disabled')).not.toBe('true')
    })

    fireEvent.mouseDown(dropdowns[0])

    expect(await screen.findByRole('option', { name: 'Bitcoin' })).toBeTruthy()
    expect(screen.getByRole('option', { name: 'Solana' })).toBeTruthy()
  })

  test('excludes the second selected coin from the first dropdown', async () => {
    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = await screen.findAllByRole('button')

    await waitFor(() => {
      expect(dropdowns[0].getAttribute('aria-disabled')).not.toBe('true')
    })

    fireEvent.mouseDown(dropdowns[0])

    expect(await screen.findByRole('option', { name: 'Bitcoin' })).toBeTruthy()
    expect(screen.queryByRole('option', { name: 'Ethereum' })).toBeNull()
  })

  test('excludes the first selected coin from the second dropdown', async () => {
    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = await screen.findAllByRole('button')

    await waitFor(() => {
      expect(dropdowns[1].getAttribute('aria-disabled')).not.toBe('true')
    })

    fireEvent.mouseDown(dropdowns[1])

    expect(await screen.findByRole('option', { name: 'Ethereum' })).toBeTruthy()
    expect(screen.queryByRole('option', { name: 'Bitcoin' })).toBeNull()
  })

  test('calls handleCoinChange when the first coin is changed', async () => {
    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = await screen.findAllByRole('button')

    await waitFor(() => {
      expect(dropdowns[0].getAttribute('aria-disabled')).not.toBe('true')
    })

    fireEvent.mouseDown(dropdowns[0])
    fireEvent.click(await screen.findByRole('option', { name: 'Solana' }))

    expect(handleCoinChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: expect.anything() }),
      false
    )
  })

  test('calls handleCoinChange when the second coin is changed', async () => {
    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    const dropdowns = await screen.findAllByRole('button')

    await waitFor(() => {
      expect(dropdowns[1].getAttribute('aria-disabled')).not.toBe('true')
    })

    fireEvent.mouseDown(dropdowns[1])
    fireEvent.click(await screen.findByRole('option', { name: 'Solana' }))

    expect(handleCoinChange).toHaveBeenCalledWith(
      expect.objectContaining({ target: expect.anything() }),
      true
    )
  })

  test('handles an invalid API response', async () => {
    get100Coins.mockResolvedValue(null)

    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    await waitFor(() => {
      const dropdowns = screen.getAllByRole('button')
      expect(dropdowns[0].getAttribute('aria-disabled')).toBe('true')
      expect(dropdowns[1].getAttribute('aria-disabled')).toBe('true')
    })
  })

  test('handles an API error', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})

    get100Coins.mockRejectedValue(new Error('API error'))

    render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        'Error fetching coins:',
        expect.any(Error)
      )
    })

    consoleSpy.mockRestore()
  })

  test('does not update state after the component is unmounted', async () => {
    let resolveCoins

    get100Coins.mockReturnValue(
      new Promise((resolve) => {
        resolveCoins = resolve
      })
    )

    const { unmount } = render(
      <SelectCoins
        crypto1="bitcoin"
        crypto2="ethereum"
        handleCoinChange={handleCoinChange}
      />
    )

    unmount()

    await act(async () => {
      resolveCoins(mockCoins)
    })

    expect(get100Coins).toHaveBeenCalledTimes(1)
  })

  
})

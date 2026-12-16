
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Search from './index'

jest.mock('@mui/icons-material/SearchRounded', () => {
  return function MockSearchIcon() {
    return <span data-testid="search-icon">Search Icon</span>
  }
})

describe('Search component', () => {
  test('renders search input and icon', () => {
    const onSearchChange = jest.fn()

    render(
      <Search search="" onSearchChange={onSearchChange} />
    )

    expect(screen.getByTestId('search-icon')).toBeTruthy()
    expect(screen.getByPlaceholderText('Search')).toBeTruthy()
  })

  test('displays the provided search value', () => {
    render(
      <Search search="bitcoin" onSearchChange={jest.fn()} />
    )

    expect(screen.getByPlaceholderText('Search').value).toBe('bitcoin')
  })

  test('calls onSearchChange when input changes', () => {
    let receivedValue = ''

    const onSearchChange = jest.fn((event) => {
      receivedValue = event.target.value
    })

    render(
      <Search search="" onSearchChange={onSearchChange} />
    )

    fireEvent.change(screen.getByPlaceholderText('Search'), {
      target: { value: 'ethereum' },
    })

    expect(onSearchChange).toHaveBeenCalledTimes(1)
    expect(receivedValue).toBe('ethereum')
  })
})

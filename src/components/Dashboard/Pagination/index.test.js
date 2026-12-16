
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import PaginationComponent from './index'

describe('PaginationComponent', () => {
  test('renders pagination with the current page', () => {
    render(
      <PaginationComponent
        page={2}
        handlePageChange={jest.fn()}
      />
    )

    expect(screen.getByRole('navigation')).toBeTruthy()

    expect(
      screen.getByRole('button', { name: 'page 2' }).getAttribute('aria-current')
    ).toBe('true')
  })

  test('calls handlePageChange when another page is selected', () => {
    const handlePageChange = jest.fn()

    render(
      <PaginationComponent
        page={2}
        handlePageChange={handlePageChange}
      />
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Go to page 3' })
    )

    expect(handlePageChange).toHaveBeenCalledTimes(1)
    expect(handlePageChange.mock.calls[0][1]).toBe(3)
  })
})

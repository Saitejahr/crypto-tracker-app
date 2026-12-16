
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Coininfo from './index'

describe('CoinInfo Component', () => {
  test('renders default heading when heading is not provided', () => {
    render(<Coininfo />)

    expect(
      screen.getByRole('heading', { name: 'Coin Information' })
    ).toBeTruthy()
  })

  test('renders custom heading', () => {
    render(<Coininfo heading="Bitcoin Information" />)

    expect(
      screen.getByRole('heading', { name: 'Bitcoin Information' })
    ).toBeTruthy()
  })

  test('renders default description when desc is not provided', () => {
    render(<Coininfo />)

    expect(
      screen.getByText('Description not available.')
    ).toBeTruthy()
  })

  test('renders short description without Read More', () => {
    render(<Coininfo desc="Bitcoin is a cryptocurrency." />)

    expect(
      screen.getByText('Bitcoin is a cryptocurrency.')
    ).toBeTruthy()

    expect(screen.queryByText(/Read More/)).toBeNull()
  })

  
test('toggles between Read More and Read Less for long descriptions', () => {
  const description = 'Bitcoin is a cryptocurrency. '.repeat(20)

  render(<Coininfo desc={description} />)

  expect(screen.getByText(/Read More/)).toBeTruthy()

  // Click Read More
  fireEvent.click(screen.getByText(/Read More/))

  // Verify full description is displayed
  const expandedElement = document.querySelector('.coin-info-desc')

  expect(expandedElement.textContent).toContain(description)
  expect(screen.getByText(/Read Less/)).toBeTruthy()

  // Click Read Less
  fireEvent.click(expandedElement)

  expect(screen.getByText(/Read More/)).toBeTruthy()
})

})

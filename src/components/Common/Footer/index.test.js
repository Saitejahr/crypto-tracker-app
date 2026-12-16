
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Footer from './index'

jest.mock('@mui/icons-material/Facebook', () => {
  return function MockFacebookIcon() {
    return <span data-testid="facebook-icon" />
  }
})

jest.mock('@mui/icons-material/Email', () => {
  return function MockEmailIcon() {
    return <span data-testid="email-icon" />
  }
})

jest.mock('@mui/icons-material/Twitter', () => {
  return function MockTwitterIcon() {
    return <span data-testid="twitter-icon" />
  }
})

jest.mock('@mui/icons-material/Instagram', () => {
  return function MockInstagramIcon() {
    return <span data-testid="instagram-icon" />
  }
})

describe('Footer Component', () => {
  test('renders CryptoTracker logo', () => {
    render(<Footer />)

    expect(screen.getByText('CryptoTracker')).toBeTruthy()
  })

  test('renders all four social icons', () => {
    render(<Footer />)

    expect(screen.getByTestId('facebook-icon')).toBeTruthy()
    expect(screen.getByTestId('email-icon')).toBeTruthy()
    expect(screen.getByTestId('twitter-icon')).toBeTruthy()
    expect(screen.getByTestId('instagram-icon')).toBeTruthy()
  })

  test('renders correct social and email links', () => {
  render(<Footer />)

  const links = screen.getAllByRole('link')

  expect(links).toHaveLength(4)
  expect(links[0].getAttribute('href')).toBe('https://facebook.com')
  expect(links[1].getAttribute('href')).toBe('mailto:saitejahr1100@gmail.com')
  expect(links[2].getAttribute('href')).toBe('https://www.twitter.com')
  expect(links[3].getAttribute('href')).toBe('https://www.instagram.com')
})

  test('scrolls to top when logo is clicked', () => {
    render(<Footer />)

    document.body.scrollTop = 100
    document.documentElement.scrollTop = 100

    fireEvent.click(screen.getByText('CryptoTracker'))

    expect(document.body.scrollTop).toBe(0)
    expect(document.documentElement.scrollTop).toBe(0)
  })
})

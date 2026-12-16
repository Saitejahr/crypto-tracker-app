
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Header from './index'
import { toast } from 'react-toastify'

jest.mock('@mui/material', () => ({
  Switch: ({ checked, onClick }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={onClick}
    >
      Theme Toggle
    </button>
  ),
}))

jest.mock('react-toastify', () => ({
  toast: {
    success: jest.fn(),
  },
}))

jest.mock('react-router-dom', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}))

jest.mock('./drawer', () => {
  return function MockTemporaryDrawer() {
    return <div data-testid="mobile-drawer">Mobile Drawer</div>
  }
})

describe('Header Component', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    jest.clearAllMocks()
  })

  test('renders CryptoTracker logo', () => {
    render(<Header />)

    expect(screen.getByText('CryptoTracker')).toBeTruthy()
  })

  test('renders all navigation links', () => {
    render(<Header />)

    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href'))
      .toBe('/')

    expect(screen.getByRole('link', { name: 'Compare' }).getAttribute('href'))
      .toBe('/compare')

    expect(screen.getByRole('link', { name: 'Watchlist' }).getAttribute('href'))
      .toBe('/watchlist')

    expect(screen.getByRole('link', { name: 'Dashboard' }).getAttribute('href'))
      .toBe('/dashboard')
  })

  test('renders Dashboard button', () => {
    render(<Header />)

    expect(screen.getByRole('button', { name: 'Dashboard' })).toBeTruthy()
  })

  test('sets light theme when no theme is saved', () => {
    render(<Header />)

    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  test('sets dark theme when dark theme is saved', () => {
    localStorage.setItem('theme', 'dark')

    render(<Header />)

    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(screen.getByRole('switch').getAttribute('aria-checked')).toBe('true')
  })

  test('changes from light mode to dark mode', () => {
    render(<Header />)

    fireEvent.click(screen.getByRole('switch'))

    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(toast.success).toHaveBeenCalledWith('Theme Changed!')
  })

  test('changes from dark mode to light mode', () => {
    localStorage.setItem('theme', 'dark')

    render(<Header />)

    fireEvent.click(screen.getByRole('switch'))

    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(toast.success).toHaveBeenCalledWith('Theme Changed!')
  })

  test('handles Dashboard button click', () => {
  const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {})

  render(<Header />)

  fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }))

  expect(consoleSpy).toHaveBeenCalledWith('btn-clicked!!!')

  consoleSpy.mockRestore()
})

  test('renders mobile drawer', () => {
    render(<Header />)

    expect(screen.getByTestId('mobile-drawer')).toBeTruthy()
  })
})

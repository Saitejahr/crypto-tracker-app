
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import TemporaryDrawer from './drawer'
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
  IconButton: ({ children, onClick }) => (
    <button type="button" aria-label="Open menu" onClick={onClick}>
      {children}
    </button>
  ),
  Drawer: ({ open, onClose, children }) =>
    open ? (
      <div data-testid="drawer">
        <button type="button" onClick={onClose}>
          Close Drawer
        </button>
        {children}
      </div>
    ) : null,
}))

jest.mock('@mui/material/Drawer', () => {
  return ({ open, onClose, children }) =>
    open ? (
      <div data-testid="drawer">
        <button type="button" onClick={onClose}>
          Close Drawer
        </button>
        {children}
      </div>
    ) : null
})

jest.mock('@mui/icons-material/MenuRounded', () => {
  return function MockMenuIcon() {
    return <span data-testid="menu-icon">Menu</span>
  }
})

jest.mock('react-toastify', () => ({
  toast: {
    success: jest.fn(),
  },
}))

jest.mock('react-router-dom', () => ({
  Link: ({ to, children }) => <a href={to}>{children}</a>,
}))

describe('TemporaryDrawer Component', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.removeAttribute('data-theme')
    jest.clearAllMocks()
  })

  test('renders menu icon', () => {
    render(<TemporaryDrawer />)

    expect(screen.getByTestId('menu-icon')).toBeTruthy()
  })

  test('drawer is closed initially', () => {
    render(<TemporaryDrawer />)

    expect(screen.queryByTestId('drawer')).toBeNull()
  })

  test('opens drawer when menu button is clicked', () => {
    render(<TemporaryDrawer />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByTestId('drawer')).toBeTruthy()
  })

  test('renders all navigation links when drawer opens', () => {
    render(<TemporaryDrawer />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))

    expect(screen.getByRole('link', { name: 'Home' }).getAttribute('href')).toBe('/')
    expect(screen.getByRole('link', { name: 'Compare' }).getAttribute('href')).toBe('/compare')
    expect(screen.getByRole('link', { name: 'Watchlist' }).getAttribute('href')).toBe('/watchlist')
    expect(screen.getByRole('link', { name: 'Dashboard' }).getAttribute('href')).toBe('/dashboard')
  })

  test('closes drawer when close button is clicked', () => {
    render(<TemporaryDrawer />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.click(screen.getByRole('button', { name: 'Close Drawer' }))

    expect(screen.queryByTestId('drawer')).toBeNull()
  })

  test('sets light theme when no theme is saved', () => {
    render(<TemporaryDrawer />)

    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
  })

  test('sets dark theme when dark theme is saved', () => {
    localStorage.setItem('theme', 'dark')

    render(<TemporaryDrawer />)

    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
  })

  test('switches from light mode to dark mode', () => {
    render(<TemporaryDrawer />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.click(screen.getByRole('switch'))

    expect(localStorage.getItem('theme')).toBe('dark')
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(toast.success).toHaveBeenCalledWith('Theme Changed!')
  })

  test('switches from dark mode to light mode', () => {
    localStorage.setItem('theme', 'dark')

    render(<TemporaryDrawer />)

    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }))
    fireEvent.click(screen.getByRole('switch'))

    expect(localStorage.getItem('theme')).toBe('light')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(toast.success).toHaveBeenCalledWith('Theme Changed!')
  })
})


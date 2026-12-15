
import React from 'react'
import { render, screen } from '@testing-library/react'
import App from './App'

jest.mock('./pages/HomePage', () => () => <div>Home Page</div>)
jest.mock('./pages/Dashboard', () => () => <div>Dashboard Page</div>)
jest.mock('./pages/Coin', () => () => <div>Coin Page</div>)
jest.mock('./pages/ComparePage', () => () => <div>Compare Page</div>)
jest.mock('./pages/Watchlist', () => () => <div>Watchlist Page</div>)

describe('Crypto Tracker App Routing', () => {
  test('renders Home Page', () => {
    window.history.pushState({}, 'Home', '/')
    render(<App />)
    expect(screen.getByText('Home Page')).toBeTruthy()
  })

  test('renders Dashboard Page', () => {
    window.history.pushState({}, 'Dashboard', '/dashboard')
    render(<App />)
    expect(screen.getByText('Dashboard Page')).toBeTruthy()
  })

  test('renders Coin Page', () => {
    window.history.pushState({}, 'Coin', '/coin/bitcoin')
    render(<App />)
    expect(screen.getByText('Coin Page')).toBeTruthy()
  })

  test('renders Compare Page', () => {
    window.history.pushState({}, 'Compare', '/compare')
    render(<App />)
    expect(screen.getByText('Compare Page')).toBeTruthy()
  })

  test('renders Watchlist Page', () => {
    window.history.pushState({}, 'Watchlist', '/watchlist')
    render(<App />)
    expect(screen.getByText('Watchlist Page')).toBeTruthy()
  })
})

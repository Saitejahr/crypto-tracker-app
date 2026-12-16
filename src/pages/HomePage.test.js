
import React from 'react'
import { render, screen } from '@testing-library/react'
import HomePage from './HomePage'

jest.mock('../components/Common/Header', () => {
  return function MockHeader() {
    return <div>Mock Header</div>
  }
})

jest.mock('../components/LandingPage/MainComponent', () => {
  return function MockMainComponent() {
    return <div>Mock Main Component</div>
  }
})

describe('HomePage Component', () => {
  test('renders Header component', () => {
    render(<HomePage />)

    expect(screen.getByText('Mock Header')).toBeTruthy()
  })

  test('renders MainComponent', () => {
    render(<HomePage />)

    expect(screen.getByText('Mock Main Component')).toBeTruthy()
  })

  test('renders both Header and MainComponent', () => {
    render(<HomePage />)

    expect(screen.getByText('Mock Header')).toBeTruthy()
    expect(screen.getByText('Mock Main Component')).toBeTruthy()
  })
})


import React from 'react'
import { render, screen } from '@testing-library/react'
import Loader from './index'

jest.mock('@mui/material', () => ({
  CircularProgress: () => <div data-testid="circular-progress">Loading...</div>,
}))

describe('Loader Component', () => {
  test('renders loader container', () => {
    const { container } = render(<Loader />)

    expect(
      container.querySelector('.loader-container')
    ).toBeTruthy()
  })

  test('renders CircularProgress indicator', () => {
    render(<Loader />)

    expect(screen.getByTestId('circular-progress')).toBeTruthy()
  })

  test('displays loading text', () => {
    render(<Loader />)

    expect(screen.getByText('Loading...')).toBeTruthy()
  })
})

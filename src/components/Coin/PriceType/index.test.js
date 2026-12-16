
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import TogglePriceType from './index'

jest.mock('@mui/material/ToggleButton', () => {
  return function MockToggleButton({ children, value, ...props }) {
    const mockReact = require('react')

    return mockReact.createElement(
      'button',
      {
        ...props,
        type: 'button',
        'data-value': value,
      },
      children
    )
  }
})

jest.mock('@mui/material/ToggleButtonGroup', () => {
  return function MockToggleButtonGroup({
    children,
    value,
    onChange,
  }) {
    const mockReact = require('react')

    return mockReact.createElement(
      'div',
      {
        'data-testid': 'toggle-group',
        'data-value': value,
      },
      mockReact.Children.map(children, (child) =>
        mockReact.cloneElement(child, {
          onClick: (event) => onChange(event, child.props.value),
          'aria-pressed': value === child.props.value,
        })
      )
    )
  }
})

describe('PriceType Component', () => {
  test('renders all three price type options', () => {
    render(
      <TogglePriceType
        priceType="prices"
        handlePriceTypeChange={jest.fn()}
      />
    )

    expect(screen.getByText('Price')).toBeTruthy()
    expect(screen.getByText('market Cap')).toBeTruthy()
    expect(screen.getByText('Total Volume')).toBeTruthy()
  })

  test('sets the selected price type', () => {
    render(
      <TogglePriceType
        priceType="market_caps"
        handlePriceTypeChange={jest.fn()}
      />
    )

    expect(screen.getByTestId('toggle-group').getAttribute('data-value'))
      .toBe('market_caps')
  })

  test('calls handler when Price is selected', () => {
    const handlePriceTypeChange = jest.fn()

    render(
      <TogglePriceType
        priceType="market_caps"
        handlePriceTypeChange={handlePriceTypeChange}
      />
    )

    fireEvent.click(screen.getByText('Price'))

    expect(handlePriceTypeChange).toHaveBeenCalledTimes(1)
    expect(handlePriceTypeChange.mock.calls[0][1]).toBe('prices')
  })

  test('calls handler when Market Cap is selected', () => {
    const handlePriceTypeChange = jest.fn()

    render(
      <TogglePriceType
        priceType="prices"
        handlePriceTypeChange={handlePriceTypeChange}
      />
    )

    fireEvent.click(screen.getByText('market Cap'))

    expect(handlePriceTypeChange).toHaveBeenCalledTimes(1)
    expect(handlePriceTypeChange.mock.calls[0][1]).toBe('market_caps')
  })

  test('calls handler when Total Volume is selected', () => {
    const handlePriceTypeChange = jest.fn()

    render(
      <TogglePriceType
        priceType="prices"
        handlePriceTypeChange={handlePriceTypeChange}
      />
    )

    fireEvent.click(screen.getByText('Total Volume'))

    expect(handlePriceTypeChange).toHaveBeenCalledTimes(1)
    expect(handlePriceTypeChange.mock.calls[0][1]).toBe('total_volumes')
  })
})

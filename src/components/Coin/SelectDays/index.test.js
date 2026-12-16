
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import SelectDays from './index'

jest.mock('@mui/material/MenuItem', () => {
  return function MockMenuItem({ children, value }) {
    const React = require('react')

    return React.createElement(
      'option',
      { value: String(value) },
      children
    )
  }
})

jest.mock('@mui/material/Select', () => {
  return function MockSelect({ children, value, onChange, ...props }) {
    const React = require('react')

    return React.createElement(
      'select',
      {
        ...props,
        value: String(value),
        onChange,
        'data-testid': 'days-select',
      },
      children
    )
  }
})

describe('SelectDays Component', () => {
  test('renders Price Change In text by default', () => {
    render(<SelectDays days={7} handleDaysChange={jest.fn()} />)

    expect(screen.getByText('Price Change In')).toBeTruthy()
  })

  test('hides Price Change In text when noPTag is true', () => {
    render(
      <SelectDays
        days={7}
        handleDaysChange={jest.fn()}
        noPTag={true}
      />
    )

    expect(screen.queryByText('Price Change In')).toBeNull()
  })

  test('renders Days text when daysText is true', () => {
    render(
      <SelectDays
        days={7}
        handleDaysChange={jest.fn()}
        daysText={true}
      />
    )

    expect(screen.getByText('Days')).toBeTruthy()
  })

  test('does not render Days text when daysText is false', () => {
    render(
      <SelectDays
        days={7}
        handleDaysChange={jest.fn()}
        daysText={false}
      />
    )

    expect(screen.queryByText('Days')).toBeNull()
  })

  test('renders all six dropdown options', () => {
    render(<SelectDays days={7} handleDaysChange={jest.fn()} />)

    expect(screen.getByText('7 Days')).toBeTruthy()
    expect(screen.getByText('30 Days')).toBeTruthy()
    expect(screen.getByText('60 Days')).toBeTruthy()
    expect(screen.getByText('90 Days')).toBeTruthy()
    expect(screen.getByText('120 Days')).toBeTruthy()
    expect(screen.getByText('1 Year')).toBeTruthy()
  })

  test('sets the selected days value', () => {
    render(<SelectDays days={30} handleDaysChange={jest.fn()} />)

    expect(screen.getByTestId('days-select').value).toBe('30')
  })

  test('calls handleDaysChange when selection changes', () => {
    const handleDaysChange = jest.fn()

    render(
      <SelectDays
        days={7}
        handleDaysChange={handleDaysChange}
      />
    )

    fireEvent.change(screen.getByTestId('days-select'), {
      target: { value: '90' },
    })

    expect(handleDaysChange).toHaveBeenCalledTimes(1)
  })

  test('supports noPTag and daysText together', () => {
    render(
      <SelectDays
        days={365}
        handleDaysChange={jest.fn()}
        noPTag={true}
        daysText={true}
      />
    )

    expect(screen.queryByText('Price Change In')).toBeNull()
    expect(screen.getByText('Days')).toBeTruthy()
    expect(screen.getByTestId('days-select').value).toBe('365')
  })
})

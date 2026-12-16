
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import Button from './button'

describe('Button Component', () => {
  test('renders button with the given text', () => {
    render(<Button text="Click Me" />)

    expect(screen.getByRole('button', { name: 'Click Me' })).toBeTruthy()
  })

  test('uses default btn class when outlined is false', () => {
    render(<Button text="Submit" outlined={false} />)

    expect(screen.getByRole('button').className).toBe('btn')
  })

  test('uses outlined-btn class when outlined is true', () => {
    render(<Button text="Cancel" outlined={true} />)

    expect(screen.getByRole('button').className).toBe('outlined-btn')
  })

  test('calls onClick when button is clicked', () => {
    const handleClick = jest.fn()

    render(<Button text="Click Me" onClick={handleClick} />)

    fireEvent.click(screen.getByRole('button', { name: 'Click Me' }))

    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})

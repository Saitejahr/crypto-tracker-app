
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import MainComponent from './index'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const mockNavigate = jest.fn()
const mockShareClick = jest.fn()

jest.mock('react-router-dom', () => ({
  useNavigate: jest.fn(),
}))

jest.mock('react-toastify', () => ({
  ToastContainer: () => <div data-testid="toast-container" />,
  toast: {
    info: jest.fn(),
  },
}))

jest.mock('framer-motion', () => {
  const React = require('react')

  return {
    motion: {
      h1: ({ children, ...props }) => <h1 {...props}>{children}</h1>,
      p: ({ children, ...props }) => <p {...props}>{children}</p>,
      div: ({ children, ...props }) => <div {...props}>{children}</div>,
      img: (props) => <img {...props} />,
    },
  }
})

jest.mock('react-web-share', () => ({
  RWebShare: ({ children, onClick }) => (
    <div data-testid="web-share" onClick={onClick}>
      {children}
    </div>
  ),
}))

jest.mock('./../../Common/Button/button', () => {
  return function MockButton({ text, onClick, outlined }) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={outlined ? 'outlined-btn' : 'btn'}
      >
        {text}
      </button>
    )
  }
})

describe('Landing Page MainComponent', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    useNavigate.mockReturnValue(mockNavigate)
  })

  test('renders main headings', () => {
    render(<MainComponent />)

    expect(screen.getByText('Track Crypto')).toBeTruthy()
    expect(screen.getByText('Real Time.')).toBeTruthy()
  })

  test('renders information text', () => {
    render(<MainComponent />)

    expect(
      screen.getByText(/Track crypto through a public api in real time/i)
    ).toBeTruthy()
  })

  test('renders Dashboard and Share App buttons', () => {
    render(<MainComponent />)

    expect(screen.getByRole('button', { name: 'Dashboard' })).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Share App' })).toBeTruthy()
  })

  test('navigates to dashboard when Dashboard button is clicked', () => {
    render(<MainComponent />)

    fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }))

    expect(mockNavigate).toHaveBeenCalledWith('/dashboard')
  })

  test('renders Share App button with outlined class', () => {
    render(<MainComponent />)

    expect(
      screen.getByRole('button', { name: 'Share App' }).className
    ).toBe('outlined-btn')
  })

  test('shows notification when app is shared', () => {
    render(<MainComponent />)

    fireEvent.click(screen.getByTestId('web-share'))

    expect(toast.info).toHaveBeenCalledWith('App Shared!')
  })

  test('renders mobile app preview image', () => {
    render(<MainComponent />)

    expect(
      screen.getByAltText('Crypto tracker mobile app preview')
    ).toBeTruthy()
  })

  test('renders ToastContainer', () => {
    render(<MainComponent />)

    expect(screen.getByTestId('toast-container')).toBeTruthy()
  })
})

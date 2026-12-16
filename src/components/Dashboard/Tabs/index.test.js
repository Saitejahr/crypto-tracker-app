
import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import TabsComponent from './index'

jest.mock('@mui/material', () => ({
  ThemeProvider: ({ children }) => <div>{children}</div>,
  createTheme: jest.fn(() => ({})),
  Tab: ({ label, value, onClick }) => (
    <button role="tab" value={value} onClick={onClick}>
      {label}
    </button>
  ),
}))

jest.mock('@mui/lab/TabContext', () => {
  return function TabContext({ children }) {
    return <div>{children}</div>
  }
})

jest.mock('@mui/lab/TabList', () => {
  const mockReact = require('react')

  return function TabList({ children, onChange }) {
    return (
      <div>
        {mockReact.Children.map(children, (child) =>
          mockReact.cloneElement(child, {
            onClick: (event) => onChange(event, child.props.value),
          })
        )}
      </div>
    )
  }
})

jest.mock('@mui/lab/TabPanel', () => {
  return function TabPanel({ children, value }) {
    return <div data-testid={`panel-${value}`}>{children}</div>
  }
})

jest.mock('../Grid', () => {
  return function MockGrid({ coin }) {
    return <div data-testid="grid-coin">{coin.name}</div>
  }
})

jest.mock('../List', () => {
  return function MockList({ coin }) {
    return (
      <tr data-testid="list-coin">
        <td>{coin.name}</td>
      </tr>
    )
  }
})

const mockCoins = [
  { id: 'bitcoin', name: 'Bitcoin' },
  { id: 'ethereum', name: 'Ethereum' },
]

describe('Dashboard Tabs component', () => {
  test('renders Grid and List tabs', () => {
    render(<TabsComponent coins={mockCoins} setSearch={jest.fn()} />)

    expect(screen.getByRole('tab', { name: 'Grid' })).toBeTruthy()
    expect(screen.getByRole('tab', { name: 'List' })).toBeTruthy()
  })

  test('displays coins in Grid view by default', () => {
    render(<TabsComponent coins={mockCoins} setSearch={jest.fn()} />)

    const gridCoins = screen.getAllByTestId('grid-coin')

    expect(gridCoins).toHaveLength(2)
    expect(gridCoins[0].textContent).toBe('Bitcoin')
    expect(gridCoins[1].textContent).toBe('Ethereum')
  })

  test('switches to List view when List tab is clicked', () => {
    render(<TabsComponent coins={mockCoins} setSearch={jest.fn()} />)

    fireEvent.click(screen.getByRole('tab', { name: 'List' }))

    expect(screen.getAllByTestId('list-coin')).toHaveLength(2)
  })

  test('displays No Items Found when there are no coins', () => {
    render(<TabsComponent coins={[]} setSearch={jest.fn()} />)

    expect(screen.getAllByText('No Items Found')).toHaveLength(2)
  })

  test('calls setSearch with empty string when Grid Clear Search is clicked', () => {
    const setSearch = jest.fn()

    render(<TabsComponent coins={[]} setSearch={setSearch} />)

    const clearButtons = screen.getAllByRole('button', {
      name: 'Clear Search',
    })

    fireEvent.click(clearButtons[0])

    expect(setSearch).toHaveBeenCalledWith('')
  })

  test('calls setSearch when List Clear Search is clicked', () => {
    const setSearch = jest.fn()

    render(<TabsComponent coins={[]} setSearch={setSearch} />)

    fireEvent.click(screen.getByRole('tab', { name: 'List' }))

    const clearButtons = screen.getAllByRole('button', {
      name: 'Clear Search',
    })

    fireEvent.click(clearButtons[1])

    expect(setSearch).toHaveBeenCalledWith('')
  })
})


import React from 'react'
import { render, screen } from '@testing-library/react'
import LineChart from './index'
import { convertNumber } from '../../../functions/convertNumber'

jest.mock('react-chartjs-2', () => ({
  Line: (props) => {
    const mockReact = require('react')

    return mockReact.createElement('div', {
      'data-testid': 'line-chart',
      'data-labels': JSON.stringify(props.data.labels),
      'data-datasets': JSON.stringify(props.data.datasets),
      'data-legend': String(props.options.plugins.legend.display),
      'data-left-price': props.options.scales.crypto1.ticks.callback(1234),
      'data-right-price': props.options.scales.crypto2.ticks.callback(1234),
    })
  },
}))

describe('LineChart Component', () => {
  test('renders the chart', () => {
    render(
      <LineChart
        chartData={{ labels: ['Jan', 'Feb'], datasets: [] }}
        priceType="prices"
        multiAxis={false}
      />
    )

    expect(screen.getByTestId('line-chart')).toBeTruthy()
  })

  test('passes chart labels and datasets correctly', () => {
    const chartData = {
      labels: ['Jan', 'Feb'],
      datasets: [{ label: 'Bitcoin', data: [100, 200] }],
    }

    render(
      <LineChart
        chartData={chartData}
        priceType="prices"
        multiAxis={false}
      />
    )

    const chart = screen.getByTestId('line-chart')

    expect(chart.getAttribute('data-labels')).toBe(
      JSON.stringify(chartData.labels)
    )

    expect(chart.getAttribute('data-datasets')).toBe(
      JSON.stringify(chartData.datasets)
    )
  })

  test('uses empty arrays when chartData is missing', () => {
    render(
      <LineChart
        chartData={null}
        priceType="prices"
        multiAxis={false}
      />
    )

    const chart = screen.getByTestId('line-chart')

    expect(chart.getAttribute('data-labels')).toBe('[]')
    expect(chart.getAttribute('data-datasets')).toBe('[]')
  })

  test('uses empty arrays when labels and datasets are invalid', () => {
    render(
      <LineChart
        chartData={{ labels: 'invalid', datasets: null }}
        priceType="prices"
        multiAxis={false}
      />
    )

    const chart = screen.getByTestId('line-chart')

    expect(chart.getAttribute('data-labels')).toBe('[]')
    expect(chart.getAttribute('data-datasets')).toBe('[]')
  })

  test('displays the legend when multiAxis is true', () => {
    render(
      <LineChart
        chartData={{ labels: [], datasets: [] }}
        priceType="prices"
        multiAxis={true}
      />
    )

    expect(
      screen.getByTestId('line-chart').getAttribute('data-legend')
    ).toBe('true')
  })

  test('hides the legend when multiAxis is false', () => {
    render(
      <LineChart
        chartData={{ labels: [], datasets: [] }}
        priceType="prices"
        multiAxis={false}
      />
    )

    expect(
      screen.getByTestId('line-chart').getAttribute('data-legend')
    ).toBe('false')
  })

  test('formats axis values as prices when priceType is prices', () => {
    render(
      <LineChart
        chartData={{ labels: [], datasets: [] }}
        priceType="prices"
        multiAxis={false}
      />
    )

    const chart = screen.getByTestId('line-chart')
    const expectedPrice = '$' + (1234).toLocaleString()

    expect(chart.getAttribute('data-left-price')).toBe(expectedPrice)
    expect(chart.getAttribute('data-right-price')).toBe(expectedPrice)
  })

  test('formats axis values using convertNumber for other price types', () => {
    render(
      <LineChart
        chartData={{ labels: [], datasets: [] }}
        priceType="market_caps"
        multiAxis={true}
      />
    )

    const chart = screen.getByTestId('line-chart')
    const expectedValue = '$' + convertNumber(1234)

    expect(chart.getAttribute('data-left-price')).toBe(expectedValue)
    expect(chart.getAttribute('data-right-price')).toBe(expectedValue)
  })
})

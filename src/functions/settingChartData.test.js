
import { settingChartData } from './settingChartData'

describe('settingChartData function', () => {
  test('sets chart data for two cryptocurrencies', () => {
    const setChartData = jest.fn()

    const prices1 = [
      [1700000000000, 30000],
      [1700086400000, 31000],
    ]

    const prices2 = [
      [1700000000000, 2000],
      [1700086400000, 2100],
    ]

    settingChartData(setChartData, prices1, prices2)

    expect(setChartData).toHaveBeenCalledTimes(1)

    const chartData = setChartData.mock.calls[0][0]

    expect(chartData.labels).toHaveLength(2)
    expect(chartData.datasets).toHaveLength(2)
    expect(chartData.datasets[0].label).toBe('Crypto 1')
    expect(chartData.datasets[0].data).toEqual([30000, 31000])
    expect(chartData.datasets[1].label).toBe('Crypto 2')
    expect(chartData.datasets[1].data).toEqual([2000, 2100])
  })

  test('sets chart data for a single cryptocurrency', () => {
    const setChartData = jest.fn()

    const prices1 = [
      [1700000000000, 30000],
      [1700086400000, 31000],
    ]

    settingChartData(setChartData, prices1, null)

    expect(setChartData).toHaveBeenCalledTimes(1)

    const chartData = setChartData.mock.calls[0][0]

    expect(chartData.labels).toHaveLength(2)
    expect(chartData.datasets).toHaveLength(1)
    expect(chartData.datasets[0].data).toEqual([30000, 31000])
    expect(chartData.datasets[0].fill).toBe(true)
  })

  test('logs an error when chart data processing fails', () => {
    const setChartData = jest.fn()
    const consoleSpy = jest
      .spyOn(console, 'log')
      .mockImplementation(() => {})

    const prices1 = null

    settingChartData(setChartData, prices1, null)

    expect(consoleSpy).toHaveBeenCalled()
    expect(setChartData).not.toHaveBeenCalled()

    consoleSpy.mockRestore()
  })
})

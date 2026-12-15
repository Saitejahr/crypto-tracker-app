
import React from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { convertNumber } from '../../../functions/convertNumber'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
)

function LineChart({ chartData, priceType, multiAxis }) {
  const safeChartData = {
    labels: Array.isArray(chartData?.labels) ? chartData.labels : [],
    datasets: Array.isArray(chartData?.datasets) ? chartData.datasets : [],
  }

  const options = {
    plugins: {
      legend: {
        display: multiAxis ? true : false,
      },
    },
    responsive: true,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    scales: {
      crypto1: {
        type: 'linear',
        display: true,
        position: 'left',
        ticks: {
          callback: function (value) {
            if (priceType === 'prices') {
              return '$' + value.toLocaleString()
            } else {
              return '$' + convertNumber(value)
            }
          },
        },
      },
      crypto2: {
        type: 'linear',
        display: true,
        position: 'right',
        ticks: {
          callback: function (value) {
            if (priceType === 'prices') {
              return '$' + value.toLocaleString()
            } else {
              return '$' + convertNumber(value)
            }
          },
        },
      },
    },
  }

  return <Line data={safeChartData} options={options} />
}

export default LineChart


import React, { useCallback, useEffect, useState } from 'react'
import Header from '../components/Common/Header'
import SelectCoins from '../components/Compare/SelectCoins'
import SelectDays from './../components/Coin/SelectDays/index'
import { coinObject } from '../functions/convertObject'
import { settingChartData } from '../functions/settingChartData'
import { getCoinData } from '../functions/getCoinData'
import { getCoinPrices } from '../functions/getCoinPrices'
import Loader from '../components/Common/Loader'
import List from '../components/Dashboard/List'
import Coininfo from '../components/Coin/CoinInfo'
import LineChart from '../components/Coin/LineChart'
import TogglePriceType from '../components/Coin/PriceType'

const ComparePage = () => {
  const [crypto1, setCrypto1] = useState('bitcoin')
  const [crypto2, setCrypto2] = useState('ethereum')
  const [crypto1Data, setCrypto1Data] = useState({})
  const [crypto2Data, setCrypto2Data] = useState({})
  const [isLoading, setIsLoading] = useState(true)
  const [days, setDays] = useState(60)
  const [priceType, setPriceType] = useState('prices')

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  })

  const getData = useCallback(async () => {
    try {
      setIsLoading(true)

      // Clear previous coin and chart data
      setCrypto1Data({})
      setCrypto2Data({})
      setChartData({
        labels: [],
        datasets: [],
      })

      // Fetch both coin details
      const [data1, data2] = await Promise.all([
        getCoinData(crypto1),
        getCoinData(crypto2),
      ])

      if (!data1 || !data2) {
        console.log('Unable to fetch comparison coin data.')
        return
      }

      coinObject(setCrypto1Data, data1)
      coinObject(setCrypto2Data, data2)

      // Fetch both coin price histories
      const [prices1, prices2] = await Promise.all([
        getCoinPrices(crypto1, days, priceType),
        getCoinPrices(crypto2, days, priceType),
      ])

      if (prices1?.length > 0 && prices2?.length > 0) {
        settingChartData(setChartData, prices1, prices2)
      } else {
        console.log('Price history data is unavailable.')
      }
    } catch (error) {
      console.log('Error fetching comparison data:', error)
    } finally {
      setIsLoading(false)
    }
  }, [crypto1, crypto2, days, priceType])

  useEffect(() => {
  getData().catch((error) => {
    console.log('Error loading comparison data:', error)
  })
}, [getData])

  const handleDaysChange = (event) => {
    setDays(event.target.value)
  }

  const handlePriceTypeChange = (event, newType) => {
    if (newType !== null) {
      setPriceType(newType)
    }
  }

  const handleCoinChange = (event, isCoin2) => {
    if (isCoin2) {
      setCrypto2(event.target.value)
    } else {
      setCrypto1(event.target.value)
    }
  }

  return (
    <div>
      <Header />

      {isLoading ? (
        <Loader />
      ) : (
        <>
          <div className="coins-days-flex">
            <SelectCoins
              crypto1={crypto1}
              crypto2={crypto2}
              handleCoinChange={handleCoinChange}
            />

            <SelectDays
              days={days}
              handleDaysChange={handleDaysChange}
              noPTag={true}
              daysText={true}
            />
          </div>

          <div className="grey-wrapper" style={{ padding: '0rem .5rem' }}>
            <List coin={crypto1Data} />
          </div>

          <div className="grey-wrapper" style={{ padding: '0rem .5rem' }}>
            <List coin={crypto2Data} />
          </div>

          <div className="grey-wrapper">
            <TogglePriceType
              priceType={priceType}
              handlePriceTypeChange={handlePriceTypeChange}
            />

            <LineChart
              chartData={chartData}
              priceType={priceType}
              multiAxis={true}
            />
          </div>

          <Coininfo
            heading={crypto1Data.name}
            desc={crypto1Data.desc}
          />

          <Coininfo
            heading={crypto2Data.name}
            desc={crypto2Data.desc}
          />
        </>
      )}
    </div>
  )
}

export default ComparePage

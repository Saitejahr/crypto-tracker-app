
import React, { useCallback, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Header from './../components/Common/Header/index'
import Loader from '../components/Common/Loader'

import { coinObject } from '../functions/convertObject'
import List from './../components/Dashboard/List/index'
import Coininfo from '../components/Coin/CoinInfo'

import { getCoinData } from '../functions/getCoinData'
import { getCoinPrices } from '../functions/getCoinPrices'
import LineChart from './../components/Coin/LineChart/index'

import SelectDays from '../components/Coin/SelectDays'
import { settingChartData } from '../functions/settingChartData'
import TogglePriceType from '../components/Coin/PriceType'

const CoinPage = () => {
  const { id } = useParams()
  const [isLoading, setIsLoading] = useState(true)
  const [coinData, setCoinData] = useState()
  const [days, setDays] = useState(60)
  const [chartData, setChartData] = useState({})
  const [priceType, setPriceType] = useState('prices')

  const getData = useCallback(async () => {
    try {
      const data = await getCoinData(id)

      if (data) {
        coinObject(setCoinData, data)

        const prices = await getCoinPrices(id, days, priceType)

        if (prices && prices.length > 0) {
          settingChartData(setChartData, prices)
        }
      }
    } catch (error) {
      console.log('Error fetching coin data:', error)
    } finally {
      setIsLoading(false)
    }
  }, [id, days, priceType])

  useEffect(() => {
    if (id) {
      setIsLoading(true)
      getData().catch((error) => {
        console.log('Error loading coin page:', error)
      })
    }
  }, [id, getData])

  const handleDaysChange = (event) => {
    setIsLoading(true)
    setDays(event.target.value)
  }

  const handlePriceTypeChange = (event, newType) => {
    setIsLoading(true)
    setPriceType(newType)
  }

  return (
    <div>
      <Header />
      {isLoading ? (
        <Loader />
      ) : coinData ? (
        <>
          <div className="grey-wrapper" style={{ padding: '0rem 1rem' }}>
            <List coin={coinData} />
          </div>
          <div className="grey-wrapper">
            <SelectDays days={days} handleDaysChange={handleDaysChange} />
            <TogglePriceType
              priceType={priceType}
              handlePriceTypeChange={handlePriceTypeChange}
            />
            <LineChart chartData={chartData} priceType={priceType} />
          </div>
          <Coininfo heading={coinData.name} desc={coinData.desc} />
        </>
      ) : (
        <p>Unable to load coin data. Please try again.</p>
      )}
    </div>
  )
}

export default CoinPage

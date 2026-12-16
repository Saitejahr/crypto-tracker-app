
import React, { useCallback, useEffect, useState } from 'react'
import Button from '../components/Common/Button/button'
import Header from '../components/Common/Header'
import TabsComponent from './../components/Dashboard/Tabs/index'
import { get100Coins } from './../functions/get100Coins'

import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function Watchlist() {
  const [watchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('watchlist')) || []
    } catch (error) {
      console.log('Error reading watchlist:', error)
      return []
    }
  })

  const [coins, setCoins] = useState([])

  const getData = useCallback(async () => {
    try {
      const allCoins = await get100Coins()

      if (allCoins) {
        setCoins(allCoins.filter((coin) => watchlist.includes(coin.id)))
      }
    } catch (error) {
      console.log('Error fetching watchlist data:', error)
    }
  }, [watchlist])

  useEffect(() => {
    if (watchlist.length > 0) {
      getData().catch((error) => {
        console.log('Error loading watchlist:', error)
      })
    }
  }, [getData, watchlist])

  return (
    <div>
      <Header />

      {watchlist.length > 0 ? (
        <>
          <TabsComponent coins={coins} />
          <ToastContainer />
        </>
      ) : (
        <div>
          <h1 style={{ textAlign: 'center' }}>
            Sorry, No Items In The Watchlist.
          </h1>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              margin: '2rem',
            }}
          >
            <a href="/dashboard">
              <Button text="Dashboard" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

export default Watchlist

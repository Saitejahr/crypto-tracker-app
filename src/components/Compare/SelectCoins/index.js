
import React, { useState, useEffect } from 'react'
import './styles.css'
import { get100Coins } from './../../../functions/get100Coins'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'

const SelectCoins = ({ crypto1, crypto2, handleCoinChange }) => {
  const [allCoins, setAllCoins] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  const styles = {
    height: '2.5rem',
    color: 'var(--white)',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: 'var(--white)',
    },
    '& .MuiSvgIcon-root': {
      color: 'var(--white)',
    },
    '&:hover': {
      '& fieldset': {
        borderColor: '#3a80e9',
      },
    },
  }

  useEffect(() => {
    let isMounted = true

    const getData = async () => {
      try {
        const myCoins = await get100Coins()

        if (isMounted) {
          setAllCoins(Array.isArray(myCoins) ? myCoins : [])
        }
      } catch (error) {
        console.log('Error fetching coins:', error)
        if (isMounted) {
          setAllCoins([])
        }
      } finally {
        if (isMounted) {
          setIsLoading(false)
        }
      }
    }

    getData().catch((error) => {
  console.log('Error loading coin options:', error)
})

    return () => {
      isMounted = false
    }
  }, [])

  const selectedCrypto1 = allCoins.some((coin) => coin.id === crypto1)
  const selectedCrypto2 = allCoins.some((coin) => coin.id === crypto2)

  return (
    <div className="coins-flex">
      <p>Crypto 1</p>
      <div className="select-box">
        <Select
          sx={styles}
          value={selectedCrypto1 ? crypto1 : ''}
          displayEmpty
          disabled={isLoading || allCoins.length === 0}
          onChange={(event) => handleCoinChange(event, false)}
        >
          {!selectedCrypto1 && (
            <MenuItem value="" disabled>
              {isLoading ? 'Loading coins...' : 'Coins unavailable'}
            </MenuItem>
          )}

          {allCoins
            .filter((item) => item.id !== crypto2)
            .map((coin) => (
              <MenuItem value={coin.id} key={coin.id}>
                {coin.name}
              </MenuItem>
            ))}
        </Select>
      </div>

      <p>Crypto 2</p>
      <div className="select-box">
        <Select
          sx={styles}
          value={selectedCrypto2 ? crypto2 : ''}
          displayEmpty
          disabled={isLoading || allCoins.length === 0}
          onChange={(event) => handleCoinChange(event, true)}
        >
          {!selectedCrypto2 && (
            <MenuItem value="" disabled>
              {isLoading ? 'Loading coins...' : 'Coins unavailable'}
            </MenuItem>
          )}

          {allCoins
            .filter((item) => item.id !== crypto1)
            .map((coin) => (
              <MenuItem value={coin.id} key={coin.id}>
                {coin.name}
              </MenuItem>
            ))}
        </Select>
      </div>
    </div>
  )
}

export default SelectCoins

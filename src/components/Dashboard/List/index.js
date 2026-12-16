
import React, { useState } from 'react'
import './styles.css'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded'
import { Tooltip } from '@mui/material'
import { convertNumber } from '../../../functions/convertNumber'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StarOutlineIcon from '@mui/icons-material/StarOutline'
import StarIcon from '@mui/icons-material/Star'
import { saveItemToWatchlist } from '../../../functions/saveItemToWatchlist'
import { removeItemToWatchlist } from '../../../functions/removeItemToWatchlist'

const List = ({ coin, delay }) => {
  const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]')
  const [isCoinAdded, setIsCoinAdded] = useState(
    watchlist.includes(coin?.id)
  )

  if (!coin || !coin.id) {
    return null
  }

  const priceChange = Number(coin.price_change_percentage_24h ?? 0)
  const currentPrice = Number(coin.current_price ?? 0)
  const totalVolume = Number(coin.total_volume ?? 0)
  const marketCap = Number(coin.market_cap ?? 0)

  return (
    <motion.tr
      className="list-row"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: delay || 0 }}
    >
      <Tooltip title="Coin Logo" placement="bottom-start">
        <td className="td-image">
          <Link to={`/coin/${coin.id}`}>
            <img src={coin.image} alt={coin.name} className="coin-logo" />
          </Link>
        </td>
      </Tooltip>

      <Tooltip title="Coin Info" placement="bottom-start">
        <td>
          <Link to={`/coin/${coin.id}`} className="name-col">
            <p className="coin-symbol">{coin.symbol}</p>
            <p className="coin-name">{coin.name}</p>
          </Link>
        </td>
      </Tooltip>

      <Tooltip title="Price Change In 24Hrs" placement="bottom-start">
        <td className="chip-flex">
          <div className={`price-chip ${priceChange < 0 ? 'chip-red' : ''}`}>
            {priceChange.toFixed(2)} %
          </div>
          <div className={`icon-chip td-icon ${priceChange < 0 ? 'chip-red' : ''}`}>
            {priceChange < 0 ? (
              <TrendingDownRoundedIcon />
            ) : (
              <TrendingUpRoundedIcon />
            )}
          </div>
        </td>
      </Tooltip>

      <Tooltip title="Current Price">
        <td>
          <Link to={`/coin/${coin.id}`}>
            <h3
              className="coin-price td-center-align"
              style={{
                color: priceChange < 0 ? 'var(--red)' : 'var(--green)',
              }}
            >
              ${currentPrice.toLocaleString('en-IN')}
            </h3>
          </Link>
        </td>
      </Tooltip>

      <Tooltip title="Total Volume" placement="bottom-end">
        <td>
          <p className="total-volume td-right-align td-total-volume">
            {totalVolume.toLocaleString('en-IN')}
          </p>
        </td>
      </Tooltip>

      <Tooltip title="Market Cap" placement="bottom-end">
        <td className="desktop-td-mkt">
          <p className="total-volume td-right-align">
            ${marketCap.toLocaleString('en-IN')}
          </p>
        </td>
      </Tooltip>

      <Tooltip title="Market Cap" placement="bottom-end">
        <td className="mobile-td-mkt">
          <p className="total-volume td-right-align">
            ${convertNumber(marketCap)}
          </p>
        </td>
      </Tooltip>

      <Tooltip title="Watchlist" placement="bottom-end">
        <td
          className={`watchlist-icon ${
            priceChange < 0 ? 'watchlist-icon-red' : ''
          }`}
          onClick={(e) => {
            if (isCoinAdded) {
              removeItemToWatchlist(e, coin.id, setIsCoinAdded)
            } else {
              saveItemToWatchlist(e, coin.id)
              setIsCoinAdded(true)
            }
          }}
        >
          {isCoinAdded ? <StarIcon /> : <StarOutlineIcon />}
        </td>
      </Tooltip>
    </motion.tr>
  )
}

export default List

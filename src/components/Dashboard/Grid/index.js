
import React, { useState } from 'react'
import './styles.css'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import StarOutlineIcon from '@mui/icons-material/StarOutline'
import StarIcon from '@mui/icons-material/Star'
import { saveItemToWatchlist } from '../../../functions/saveItemToWatchlist'
import { removeItemToWatchlist } from '../../../functions/removeItemToWatchlist'

const Grid = ({ coin, delay }) => {
  const watchlist = JSON.parse(localStorage.getItem('watchlist'))
  const [isCoinAdded, setIsCoinAdded] = useState(watchlist?.includes(coin.id))

  const handleWatchlistClick = (e) => {
    e.preventDefault()
    e.stopPropagation()

    if (isCoinAdded) {
      removeItemToWatchlist(e, coin.id, setIsCoinAdded)
    } else {
      setIsCoinAdded(true)
      saveItemToWatchlist(e, coin.id)
    }
  }

  return (
    <Link to={`/coin/${coin.id}`}>
      <motion.div
        className={`grid-container ${
          coin.price_change_percentage_24h < 0 && 'grid-container-red'
        }`}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: delay }}
      >
        <div className="info-flex">
          <img src={coin.image} alt={coin.name} className="coin-logo" />
          <div className="icon-flex">
            <div className="name-col">
              <p className="coin-symbol">{coin.symbol}</p>
              <p className="coin-name">{coin.name}</p>
            </div>
            <button
              type="button"
              aria-label={
                isCoinAdded ? 'Remove from watchlist' : 'Add to watchlist'
              }
              className={`watchlist-icon ${
                coin.price_change_percentage_24h < 0 && 'watchlist-icon-red'
              }`}
              onClick={handleWatchlistClick}
            >
              {isCoinAdded ? <StarIcon /> : <StarOutlineIcon />}
            </button>
          </div>
        </div>
        {coin.price_change_percentage_24h > 0 ? (
          <div className="chip-flex">
            <div className="price-chip">
              {coin.price_change_percentage_24h.toFixed(2)} %
            </div>
            <div className="icon-chip">
              <TrendingUpRoundedIcon />
            </div>
          </div>
        ) : (
          <div className="chip-flex">
            <div className="price-chip chip-red">
              {coin.price_change_percentage_24h.toFixed(2)} %
            </div>
            <div className="icon-chip chip-red">
              <TrendingDownRoundedIcon />
            </div>
          </div>
        )}
        <div className="info-container">
          <h3
            className="coin-price"
            style={{
              color:
                coin.price_change_percentage_24h < 0
                  ? 'var(--red)'
                  : 'var(--green)',
            }}
          >
            ${coin.current_price.toLocaleString()}
          </h3>
          <p className="total-volume">
            Total Volume : {coin.total_volume.toLocaleString()}
          </p>
          <p className="total-volume">
            Market Cap : ${coin.market_cap.toLocaleString()}
          </p>
        </div>
      </motion.div>
    </Link>
  )
}

export default Grid

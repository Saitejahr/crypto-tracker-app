
import axios from 'axios'

export const get100Coins = async () => {
  try {
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false&locale=en'
    )

    console.log('Coins fetched successfully:', response.data)

    return response.data
  } catch (error) {
    if (error.response) {
      console.log('CoinGecko API error:', error.response.status)
    } else {
      console.log('Network error:', error.message)
    }

    return []
  }
}

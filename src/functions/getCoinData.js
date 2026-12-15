
import axios from 'axios'

export const getCoinData = async (id) => {
  try {
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}`
    )

    console.log(`${id} data fetched successfully`)

    return response.data
  } catch (error) {
    if (error.response) {
      console.log(
        `Failed to fetch ${id}:`,
        error.response.status
      )
    } else {
      console.log(`Network error for ${id}:`, error.message)
    }

    return null
  }
}

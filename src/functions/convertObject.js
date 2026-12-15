
export const coinObject = (setState, data) => {
  if (!data || !data.market_data) {
    console.log('Invalid coin data received:', data)
    return
  }

  setState({
    id: data.id || '',
    name: data.name || '',
    symbol: data.symbol || '',
    image: data.image?.large || '',
    desc: data.description?.en || 'Description not available.',
    price_change_percentage_24h:
      data.market_data.price_change_percentage_24h ?? 0,
    total_volume: data.market_data.total_volume?.usd ?? 0,
    current_price: data.market_data.current_price?.usd ?? 0,
    market_cap: data.market_data.market_cap?.usd ?? 0,
  })
}

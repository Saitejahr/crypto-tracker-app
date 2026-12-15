
import { saveItemToWatchlist } from './saveItemToWatchlist'
import { removeItemToWatchlist } from './removeItemToWatchlist'
import { toast } from 'react-toastify'

jest.mock('react-toastify', () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}))

describe('saveItemToWatchlist', () => {
  let event

  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
    event = { preventDefault: jest.fn() }
  })

  test('adds a coin to an empty watchlist', () => {
    saveItemToWatchlist(event, 'bitcoin')

    expect(event.preventDefault).toHaveBeenCalled()
    expect(JSON.parse(localStorage.getItem('watchlist'))).toEqual(['bitcoin'])
    expect(toast.success).toHaveBeenCalled()
  })

  test('adds a new coin to an existing watchlist', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin']))

    saveItemToWatchlist(event, 'ethereum')

    expect(JSON.parse(localStorage.getItem('watchlist'))).toEqual([
      'bitcoin',
      'ethereum'
    ])
    expect(toast.success).toHaveBeenCalled()
  })

  test('does not add a duplicate coin', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin']))

    saveItemToWatchlist(event, 'bitcoin')

    expect(JSON.parse(localStorage.getItem('watchlist'))).toEqual(['bitcoin'])
    expect(toast.error).toHaveBeenCalled()
  })
})

describe('removeItemToWatchlist', () => {
  let event
  let setIsCoinAdded

  beforeEach(() => {
    localStorage.clear()
    jest.clearAllMocks()
    event = { preventDefault: jest.fn() }
    setIsCoinAdded = jest.fn()
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('cancels removal when confirmation is declined', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin', 'ethereum']))
    jest.spyOn(window, 'confirm').mockReturnValue(false)

    removeItemToWatchlist(event, 'bitcoin', setIsCoinAdded)

    expect(event.preventDefault).toHaveBeenCalled()
    expect(setIsCoinAdded).toHaveBeenCalledWith(true)
    expect(JSON.parse(localStorage.getItem('watchlist'))).toEqual([
      'bitcoin',
      'ethereum'
    ])
    expect(toast.error).toHaveBeenCalled()
  })

  test('removes a coin when confirmation is accepted', () => {
    localStorage.setItem('watchlist', JSON.stringify(['bitcoin', 'ethereum']))
    jest.spyOn(window, 'confirm').mockReturnValue(true)

    removeItemToWatchlist(event, 'bitcoin', setIsCoinAdded)

    expect(setIsCoinAdded).toHaveBeenCalledWith(false)
    expect(JSON.parse(localStorage.getItem('watchlist'))).toEqual(['ethereum'])
    expect(toast.success).toHaveBeenCalled()
  })
})

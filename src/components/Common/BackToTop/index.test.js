
import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'
import BackToTop from './index'

describe('BackToTop component', () => {
  beforeEach(() => {
    document.body.scrollTop = 0
    document.documentElement.scrollTop = 0
    window.scrollTo = jest.fn()
  })

  test('button is hidden when page is at the top', () => {
    render(<BackToTop />)

    const button = document.getElementById('myBtn')

    expect(button.style.display).toBe('none')
  })

  test('button becomes visible when document scrolls beyond 300 pixels', () => {
    render(<BackToTop />)

    document.documentElement.scrollTop = 350

    act(() => {
      fireEvent.scroll(window)
    })

    const button = document.getElementById('myBtn')

    expect(button.style.display).toBe('flex')
  })

  test('button becomes visible when body scrolls beyond 300 pixels', () => {
    render(<BackToTop />)

    document.body.scrollTop = 350

    act(() => {
      fireEvent.scroll(window)
    })

    const button = document.getElementById('myBtn')

    expect(button.style.display).toBe('flex')
  })

  test('button becomes hidden when page scrolls back to top', () => {
    render(<BackToTop />)

    document.documentElement.scrollTop = 350

    act(() => {
      fireEvent.scroll(window)
    })

    const button = document.getElementById('myBtn')
    expect(button.style.display).toBe('flex')

    document.documentElement.scrollTop = 0

    act(() => {
      fireEvent.scroll(window)
    })

    expect(button.style.display).toBe('none')
  })

  test('clicking button scrolls smoothly to top', () => {
    render(<BackToTop />)

    const button = document.getElementById('myBtn')

    fireEvent.click(button)

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: 'smooth',
    })
  })

  test('removes scroll event listener when component unmounts', () => {
    const removeListener = jest.spyOn(window, 'removeEventListener')

    const { unmount } = render(<BackToTop />)

    unmount()

    expect(removeListener).toHaveBeenCalledWith(
      'scroll',
      expect.any(Function)
    )

    removeListener.mockRestore()
  })
})

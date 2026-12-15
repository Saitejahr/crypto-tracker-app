
import { useEffect, useState } from 'react'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'
import './styles.css'

const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const scrollFunction = () => {
      setIsVisible(
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
      )
    }

    window.addEventListener('scroll', scrollFunction)

    scrollFunction()

    return () => {
      window.removeEventListener('scroll', scrollFunction)
    }
  }, [])

  const topFunction = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <button
      className="back-top-top-btn"
      id="myBtn"
      type="button"
      onClick={topFunction}
      aria-label="Back to top"
      title="Back to top"
      style={{ display: isVisible ? 'flex' : 'none' }}
    >
      <ArrowUpwardRoundedIcon style={{ color: 'var(--blue)' }} />
    </button>
  )
}

export default BackToTop

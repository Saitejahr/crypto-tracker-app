
import React from 'react'
import './styles.css'

function Button({ text, onClick, outlined }) {
  return (
    <button
      type="button"
      className={outlined ? 'outlined-btn' : 'btn'}
      onClick={onClick}
    >
      {text}
    </button>
  )
}

export default Button

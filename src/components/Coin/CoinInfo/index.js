
import React, { useState } from 'react'
import './styles.css'

const Coininfo = ({ heading, desc }) => {
  const [flag, setFlag] = useState(false)

  const safeDesc = desc || 'Description not available.'

  const shortDesc =
    safeDesc.slice(0, 350) +
    "<span style='color:var(--grey)'> Read More...</span>"

  const longDesc =
    safeDesc +
    "<span style='color:var(--grey)'> Read Less...</span>"

  return (
    <div className="grey-wrapper">
      <h2 className="coin-info-heading">
        {heading || 'Coin Information'}
      </h2>

      {safeDesc.length > 350 ? (
        <p
          onClick={() => setFlag(!flag)}
          className="coin-info-desc"
          dangerouslySetInnerHTML={{
            __html: !flag ? shortDesc : longDesc,
          }}
        />
      ) : (
        <p className="coin-info-desc">{safeDesc}</p>
      )}
    </div>
  )
}

export default Coininfo

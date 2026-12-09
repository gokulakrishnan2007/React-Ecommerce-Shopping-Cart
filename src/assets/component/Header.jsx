
import React from 'react'

const Header = ({ totalQuantity, setShowCart }) => {
  return (
    <div className="header">
      <h2>ShopZone</h2>
      <div className="header-buttons">
        <button onClick={() => setShowCart(false)}>
          Home
        </button>
        <button onClick={() => setShowCart(true)}>
          Cart ({totalQuantity})
        </button>

      </div>

    </div>
  )
}

export default Header

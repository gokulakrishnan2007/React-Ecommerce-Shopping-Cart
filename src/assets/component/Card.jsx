
import React from 'react'

const Cart = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeProduct,
  totalPrice
}) => {

  return (
    <div className="cart-section">
      <h2>My Cart</h2>

      {cart.length === 0 ? (
        <h3>Your Cart is Empty</h3>
      ) : (

        cart.map((item) => (

          <div className="cart-card" key={item.id}>

            <img src={item.image} alt={item.title} />
            <div>
              <h3>{item.title}</h3>
              <p>Price: ₹{item.price}</p>

              <button onClick={() => decreaseQuantity(item.id)}>
                -
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)}>
                +
              </button>
              <button onClick={() => removeProduct(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))

      )}

      <h2>Total Price: ₹{totalPrice}</h2>

    </div>
  )
}

export default Cart

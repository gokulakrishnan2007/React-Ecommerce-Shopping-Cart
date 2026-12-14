import react, { useState } from 'react'

import productsData from './assets/data/ProductData.js'

import Header from './assets/component/Header'
import Banner from './assets/component/Banner'
import ProductList from './assets/component/ProductList'
import Cart from "./assets/component/Card";

import './App.css'
const App = () => {

  const [cart, setCart] = useState([])
  const [showCart, setShowCart] = useState(false)

  // Add to Cart
  const addToCart = (product) => {

    const existingProduct = cart.find(
      (item) => item.id === product.id
    )

    if (existingProduct) {

      setCart(cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ))

    } else {

      setCart([...cart, { ...product, quantity: 1 }])

    }
  }

  // Increase Quantity
  const increaseQuantity = (id) => {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    ))

  }

  // Decrease Quantity
  const decreaseQuantity = (id) => {

    setCart(cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    ).filter((item) => item.quantity > 0))

  }

  // Remove Product
  const removeProduct = (id) => {

    setCart(cart.filter((item) => item.id !== id))

  }

  // Total Quantity
  const totalQuantity = cart.reduce(
    (total, item) => total + item.quantity, 0
  )

  // Total Price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity, 0
  )

  return (
    <div>

      <Header
        totalQuantity={totalQuantity}
        setShowCart={setShowCart}
      />

      {showCart ? (

        <Cart
          cart={cart}
          increaseQuantity={increaseQuantity}
          decreaseQuantity={decreaseQuantity}
          removeProduct={removeProduct}
          totalPrice={totalPrice}
        />

      ) : (

        <>
          <Banner />

          <ProductList
            products={productsData.products}
            addToCart={addToCart}
          />
        </>

      )}

    </div>
  )
}

export default App


import React from 'react'
import ProductCard from './ProductCard'
const ProductList = ({ products, addToCart }) => {
  return (
    <div className="product-section">
      <h2>Our Products</h2>

      <div className="product-list">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />

        ))}

      </div>

    </div>
  )
}

export default ProductList

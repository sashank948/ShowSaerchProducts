import React from 'react'
import ProductCard from './ProductCard'
import '../index.css'
function ProductList({products,addToCart}) {
  return (
    <div className='productList'>
      {products.map(product=><ProductCard  key={product.id} product={product} addToCart={addToCart}/>)}
    </div>
  )
}

export default ProductList

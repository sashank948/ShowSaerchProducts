import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
function ProductCard({product,addToCart}) {
  return (
    <div className='productCard'>
      <img src={product.image} alt="" />
      <h4>{product.title}</h4>
      <h5>₹ {product.price}</h5>
      <button onClick={()=>{addToCart(product)}}><FaShoppingCart /></button>

    </div>
  )
}

export default ProductCard

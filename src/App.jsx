import React, { useEffect, useState } from 'react'
import ProductList from './components/ProductList';

function App() {
  const [products,setProducts]=useState([]);
  const [cart,setCart]=useState([]);
  const [category,setcategory]=useState('all');
  const [filteredProducts,setfilteredProducts]=useState([]);
  const [search,setSearch]=useState('');
  useEffect(()=>{
    fetch('https://fakestoreapi.com/products').then(raw=>raw.json()).then(setProducts);
  },[]);

  const addToCart = (product)=>{
    setCart(prev=>{
      const existing=prev.find(item=>item.id===product.id);
      if(existing){
        return prev.map(item=>
          item.id===product.id?{...item,qty:item.qty+1}:item
        );
      }
      return [...prev,{...product,qty:1}];
    })

  }
 const deleteFromCart=(product)=>{
  setCart(prev=>{
    const existing=prev.find(item=>item.id===product.id);
    if(existing.qty<=1){
      return prev.filter(item=>item.id!==product.id);
    }
    return prev.map(item=>item.id===product.id ? {...item,qty:item.qty-1}:item)
    
  })
 }

  useEffect(()=>{
    if(category==='all'){
      setfilteredProducts(products);
    }
    else{
      setfilteredProducts(products.filter(item=>item.category===category))
    }
  },[products,category])

  useEffect(()=>{
    let result=products
    if(search){
      result=products.filter(item=>item.title.toLowerCase().includes(search.toLocaleLowerCase()))
    }
    if(category !=='all'){
      result=result.filter(item=>item.category===category)

    }
    setfilteredProducts(result);
  },[products,search,category])


  return (
   <>
    <div className="category-filter" style={{ padding: '1rem', background: '#f8f9fa', display: 'flex', gap: '1rem' }}>
       <input 
    placeholder="Search products..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{ padding: '0.5rem', flex: 1 }}
  />
      <select value={category}
      onChange={(e)=>setcategory(e.target.value)}>
        <option value="all">All categories</option>
        <option value="electronics">Electronics</option>
        <option value="men's clothing">Men's Clothing</option>
        <option value="women's clothing">Women's Clothing</option>
        <option value="jewelery">Jewelery</option>

      </select>
    </div>
    <div className='wrapper'>
      <div className="sidebar">
        <h3>🛒 Cart ({cart.length})</h3>
        {/* Cart items will go here */}
        {cart.map(item => (
          <div key={item.id}>
            {item.title} - ₹{item.price} x {item.qty}
            <br />
            <button onClick={()=>addToCart(item)}>+</button>
            <button onClick={()=>deleteFromCart(item)}>-</button>
          </div>
        ))}
        
      </div>
      <ProductList products={filteredProducts} addToCart={addToCart}/>
    </div>
   </>
  )
}

export default App

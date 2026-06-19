import React, { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCard';
import "../styles/home.css"


function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/products');
        const data = await res.json();
        setProducts(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])
  return (
    <div className='home-container'>
      <div className='hero-banner'>
        <h1>Welcome to Shopnest</h1>
        <p>Your one stop shop for all your needs. Explore our wide range of products</p>
      </div>

      <h2>Featured Products</h2>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className='product-grid'>
          {products.map((product) =>(
            <ProductCard key={product._id} product={product}></ProductCard>
          ))}
        </div>
      )}


    </div>
  )
}

export default Home
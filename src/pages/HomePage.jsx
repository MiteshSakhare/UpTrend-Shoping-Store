import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductFilters from '../components/ProductFilters'
import LoadingSpinner from '../components/LoadingSpinner'
import { fetchProducts } from '../services/api'

const HomePage = () => {
  const [products, setProducts] = useState([])
  const [sortedProducts, setSortedProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('default')
  const location = useLocation()

  useEffect(() => {
    loadProducts()
  }, [location.search])

  useEffect(() => {
    sortProducts()
  }, [products, sortBy])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams(location.search)
      const categoriesParam = params.get('categories')
      const categories = categoriesParam ? categoriesParam.split(',') : []
      
      const data = await fetchProducts(categories)
      setProducts(data)
    } catch (error) {
      console.error('Failed to load products:', error)
    } finally {
      setLoading(false)
    }
  }

  const sortProducts = () => {
    let sorted = [...products]
    
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'name-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title))
        break
      default:
        // Keep original order
        break
    }
    
    setSortedProducts(sorted)
  }

  const handleSortChange = (newSort) => {
    setSortBy(newSort)
  }

  if (loading) {
    return <LoadingSpinner />
  }

  return (
    <section className="container py-4">
      <ProductFilters onSortChange={handleSortChange} currentSort={sortBy} />
      
      <main>
        <header className="mb-4">
          <h1 className="h2">
            <i className="bi bi-grid me-2"></i>
            Our Products
          </h1>
          <p className="text-muted">
            {sortedProducts.length} {sortedProducts.length === 1 ? 'product' : 'products'} available
          </p>
        </header>
        
        {sortedProducts.length === 0 ? (
          <div className="empty-cart">
            <i className="bi bi-inbox empty-cart-icon"></i>
            <h2>No Products Found</h2>
            <p>Try adjusting your filters to see more products.</p>
          </div>
        ) : (
          <div className="row g-4">
            {sortedProducts.map((product) => (
              <div key={product.id} className="col-12 col-sm-6 col-lg-4">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </main>
    </section>
  )
}

export default HomePage

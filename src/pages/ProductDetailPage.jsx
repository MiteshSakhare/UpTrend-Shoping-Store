import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'
import LoadingSpinner from '../components/LoadingSpinner'
import { fetchProductById } from '../services/api'

const ProductDetailPage = observer(() => {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const cartStore = useCart()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProduct()
  }, [id])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const data = await fetchProductById(id)
      setProduct(data)
    } catch (error) {
      console.error('Failed to load product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (product) {
      cartStore.addItem(product)
    }
  }

  const handleBackToHome = () => {
    // Navigate back to preserve filters if coming from filtered page
    if (location.state?.from) {
      navigate(location.state.from)
    } else {
      navigate(-1) // Go back to previous page
    }
  }

  if (loading) {
    return <LoadingSpinner />
  }

  if (!product) {
    return (
      <div className="container py-5">
        <div className="empty-cart">
          <i className="bi bi-exclamation-circle empty-cart-icon"></i>
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <button className="btn-primary-custom" onClick={handleBackToHome}>
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  const isAlreadyInCart = cartStore.isInCart(product.id)

  return (
    <article className="container py-4">
      <nav className="mb-4">
        <button
          type="button"
          className="btn-outline-custom"
          onClick={handleBackToHome}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Products
        </button>
      </nav>

      <div className="product-detail-container fade-in">
        <div className="row">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="product-detail-image-container">
              <img
                src={product.image}
                alt={product.title}
                className="product-detail-image"
              />
            </div>
          </div>

          <div className="col-lg-6">
            <header>
              <span className="product-category">{product.category}</span>
              <h1 className="product-detail-title">{product.title}</h1>
            </header>

            {product.rating && (
              <div className="product-rating">
                <span className="rating-stars">
                  {'★'.repeat(Math.round(product.rating.rate))}
                  {'☆'.repeat(5 - Math.round(product.rating.rate))}
                </span>
                <span>
                  {product.rating.rate} ({product.rating.count} reviews)
                </span>
              </div>
            )}

            <p className="product-detail-price">
              ${product.price.toFixed(2)}
            </p>

            <section>
              <h2 className="h5 mb-3">Description</h2>
              <p className="product-detail-description">
                {product.description}
              </p>
            </section>

            <div className="mt-4">
              {isAlreadyInCart ? (
                <button
                  type="button"
                  className="btn-primary-custom"
                  disabled
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Already in Cart
                </button>
              ) : (
                <button
                  type="button"
                  className="btn-primary-custom"
                  onClick={handleAddToCart}
                >
                  <i className="bi bi-cart-plus me-2"></i>
                  Add to My Cart
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  )
})

export default ProductDetailPage

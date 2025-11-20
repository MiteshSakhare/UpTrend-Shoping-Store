import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'

const ProductCard = observer(({ product }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const cartStore = useCart()

  const handleCardClick = (e) => {
    // Don't navigate if clicking the quick add button
    if (e.target.closest('.quick-add-btn')) {
      return
    }
    // Pass current location to preserve filters on back navigation
    navigate(`/product/${product.id}/details`, {
      state: { from: location.pathname + location.search }
    })
  }

  const handleQuickAdd = (e) => {
    e.stopPropagation()
    cartStore.addItem(product)
    e.currentTarget.blur()
  }

  const isInCart = cartStore.isInCart(product.id)

  return (
    <article 
      className="product-card fade-in"
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => e.key === 'Enter' && handleCardClick(e)}
    >
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
          loading="lazy"
        />
        <button
          className="quick-add-btn"
          onClick={handleQuickAdd}
          disabled={isInCart}
          aria-label={isInCart ? "Already in cart" : "Add to cart"}
        >
          {isInCart ? (
            <>
              <i className="bi bi-check-circle me-2"></i>
              In Cart
            </>
          ) : (
            <>
              <i className="bi bi-cart-plus me-2"></i>
              Quick Add
            </>
          )}
        </button>
      </div>
      <div className="product-card-body">
        <span className="product-category">{product.category}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </article>
  )
})

export default ProductCard

import React from 'react'
import { useNavigate } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'
import CartItem from '../components/CartItem'

const CartPage = observer(() => {
  const cartStore = useCart()
  const navigate = useNavigate()

  const handleContinueShopping = () => {
    navigate('/')
  }

  if (cartStore.items.length === 0) {
    return (
      <section className="container py-5">
        <div className="empty-cart">
          <i className="bi bi-cart-x empty-cart-icon"></i>
          <h1>Your Cart is Empty</h1>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <button
            type="button"
            className="btn-primary-custom"
            onClick={handleContinueShopping}
          >
            <i className="bi bi-shop me-2"></i>
            Continue Shopping
          </button>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-4">
      <header className="mb-4">
        <h1 className="h2">
          <i className="bi bi-cart3 me-2"></i>
          Shopping Cart
        </h1>
        <p className="text-muted">
          {cartStore.itemCount} {cartStore.itemCount === 1 ? 'item' : 'items'} in your cart
        </p>
      </header>

      <div className="row">
        <main className="col-lg-8 mb-4">
          {cartStore.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
          
          <button
            type="button"
            className="btn-outline-custom mt-3"
            onClick={handleContinueShopping}
          >
            <i className="bi bi-arrow-left me-2"></i>
            Continue Shopping
          </button>
        </main>

        <aside className="col-lg-4">
          <div className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            
            <div className="cart-summary-row">
              <span>Subtotal:</span>
              <span>${cartStore.totalPrice.toFixed(2)}</span>
            </div>
            
            <div className="cart-summary-row">
              <span>Shipping:</span>
              <span className="text-success">FREE</span>
            </div>
            
            <div className="cart-summary-row">
              <span>Tax:</span>
              <span>$0.00</span>
            </div>
            
            <div className="cart-summary-row cart-summary-total">
              <span>Total:</span>
              <span>${cartStore.totalPrice.toFixed(2)}</span>
            </div>
            
            <button
              type="button"
              className="btn-primary-custom w-100 mt-4"
              onClick={() => alert('Checkout functionality coming soon!')}
            >
              <i className="bi bi-credit-card me-2"></i>
              Proceed to Checkout
            </button>
          </div>
        </aside>
      </div>
    </section>
  )
})

export default CartPage

import React from 'react'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'

const CartItem = observer(({ item }) => {
  const cartStore = useCart()

  const handleRemove = () => {
    cartStore.removeItem(item.id)
  }

  return (
    <article className="cart-item fade-in">
      <div className="cart-item-image-container">
        <img
          src={item.image}
          alt={item.title}
          className="cart-item-image"
          loading="lazy"
        />
      </div>
      <div className="cart-item-details">
        <h3 className="cart-item-title">{item.title}</h3>
        <p className="text-muted text-capitalize mb-2">
          <i className="bi bi-tag me-2"></i>
          {item.category}
        </p>
        <p className="cart-item-price">${item.price.toFixed(2)}</p>
      </div>
      <button
        type="button"
        className="btn-danger-custom"
        onClick={handleRemove}
        aria-label={`Remove ${item.title} from cart`}
      >
        <i className="bi bi-trash me-2"></i>
        Remove
      </button>
    </article>
  )
})

export default CartItem

import React from 'react'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'

const Footer = observer(() => {
  const cartStore = useCart()

  return (
    <footer className="footer">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-4 text-center text-md-start mb-2 mb-md-0">
            <p className="mb-0">❤️ Mitesh Sakhare </p>
          </div>
          <div className="col-md-4 text-center mb-2 mb-md-0">
            <p className="mb-0">
              <i className="bi bi-cart-check me-2"></i>
              Items in Cart: <strong>{cartStore.itemCount}</strong>
            </p>
          </div>
          <div className="col-md-4 text-center text-md-end">
            <p className="mb-0">
              <i className="bi bi-currency-dollar me-2"></i>
              Total Value: <strong>${cartStore.totalPrice.toFixed(2)}</strong>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
})

export default Footer

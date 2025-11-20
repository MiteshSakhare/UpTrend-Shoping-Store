import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { observer } from 'mobx-react-lite'
import { useCart } from '../store/CartContext'

const Header = observer(() => {
  const cartStore = useCart()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky-header">
      <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: 'var(--primary-color)' }}>
        <div className="container">
          <Link to="/" className="navbar-brand">
            <i className="bi bi-shop me-2"></i>
            UpTrend
          </Link>
          
          <button 
            className="navbar-toggler" 
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-controls="navbarNav" 
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>
                  <i className="bi bi-house me-1"></i>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/cart" className="nav-link position-relative" onClick={() => setIsOpen(false)}>
                  <i className="bi bi-cart3 me-1"></i>
                  Cart
                  {cartStore.itemCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                      {cartStore.itemCount}
                    </span>
                  )}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
})

export default Header

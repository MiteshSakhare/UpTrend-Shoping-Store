import React, { createContext, useContext } from 'react'
import cartStore from './CartStore'

const CartContext = createContext(cartStore)

export const CartProvider = ({ children }) => {
  return (
    <CartContext.Provider value={cartStore}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within CartProvider')
  }
  return context
}

import { makeAutoObservable } from 'mobx'

class CartStore {
  items = []

  constructor() {
    makeAutoObservable(this)
    this.loadFromStorage()
  }

  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id)
    
    if (!existingItem) {
      this.items.push({ ...product, quantity: 1 })
      this.saveToStorage()
    }
  }

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId)
    this.saveToStorage()
  }

  get itemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0)
  }

  get totalPrice() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  isInCart(productId) {
    return this.items.some(item => item.id === productId)
  }

  saveToStorage() {
    sessionStorage.setItem('cart', JSON.stringify(this.items))
  }

  loadFromStorage() {
    const savedCart = sessionStorage.getItem('cart')
    if (savedCart) {
      this.items = JSON.parse(savedCart)
    }
  }

  clearCart() {
    this.items = []
    this.saveToStorage()
  }
}

export default new CartStore()

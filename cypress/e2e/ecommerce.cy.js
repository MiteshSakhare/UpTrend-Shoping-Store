describe('E-Commerce Application E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearAllSessionStorage()
  })

  it('should load the home page with products', () => {
    cy.contains('Our Products').should('be.visible')
    cy.get('.product-card').should('have.length.greaterThan', 0)
  })

  it('should filter products by category', () => {
    cy.contains('electronics').click()
    cy.url().should('include', 'categories=electronics')
    cy.wait(1000)
    cy.get('.product-card').each(($card) => {
      cy.wrap($card).contains('electronics')
    })
  })

  it('should navigate to product detail page', () => {
    cy.get('.product-card').first().click()
    cy.url().should('match', /\/product\/\d+\/details/)
    cy.contains('Add to My Cart').should('be.visible')
  })

  it('should add product to cart', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.contains('Already in Cart').should('be.visible')
    cy.get('.cart-badge').should('contain', '1')
  })

  it('should display cart items correctly', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.get('.bi-cart3').click()
    cy.url().should('include', '/cart')
    cy.get('.cart-item').should('have.length', 1)
  })

  it('should remove item from cart', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.get('.bi-cart3').click()
    cy.contains('Remove').click()
    cy.contains('Your Cart is Empty').should('be.visible')
  })

  it('should persist cart state in sessionStorage', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.reload()
    cy.get('.cart-badge').should('contain', '1')
  })

  it('should show total value in footer', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.get('.footer').should('contain', 'Total Value')
    cy.get('.footer').should('contain', '$')
  })

  it('should navigate back to home from product detail', () => {
    cy.get('.product-card').first().click()
    cy.contains('Back to Products').click()
    cy.url().should('eq', Cypress.config().baseUrl + '/')
  })

  it('should handle empty cart state', () => {
    cy.get('.bi-cart3').click()
    cy.contains('Your Cart is Empty').should('be.visible')
    cy.contains('Continue Shopping').should('be.visible')
  })

  it('should clear filters', () => {
    cy.contains('electronics').click()
    cy.url().should('include', 'categories=electronics')
    cy.contains('Clear Filters').click()
    cy.url().should('not.include', 'categories')
  })

  it('should display correct product count', () => {
    cy.get('.product-card').its('length').then((count) => {
      cy.contains(`${count} products available`).should('be.visible')
    })
  })
})

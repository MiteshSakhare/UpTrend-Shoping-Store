describe('E-Commerce Application E2E Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearCart()
  })

  it('should load the home page with products', () => {
    cy.contains('Our Products').should('be.visible')
    cy.get('.product-card').should('have.length.greaterThan', 0)
  })

  it('should filter products by category', () => {
    cy.get('.filter-chip').first().click()
    cy.wait(1000)
    cy.url().should('include', 'categories=')
  })

  it('should navigate to product detail page', () => {
    cy.get('.product-card').first().click()
    cy.url().should('match', /\/product\/\d+\/details/)
    cy.contains('Add to My Cart').should('be.visible')
  })

  it('should add product to cart from detail page', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.contains('Already in Cart').should('be.visible')
    cy.get('.badge').should('contain', '1')
  })

  it('should quick add product to cart from home page', () => {
    // Hover and force click (since CSS hover doesn't work in Cypress)
    cy.get('.product-card').first().within(() => {
      cy.get('.quick-add-btn').click({ force: true })
    })
    cy.get('.badge').should('contain', '1')
  })

  it('should display cart items correctly', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.get('.nav-link').contains('Cart').click()
    cy.url().should('include', '/cart')
    cy.get('.cart-item').should('have.length', 1)
  })

  it('should remove item from cart', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.get('.nav-link').contains('Cart').click()
    cy.contains('Remove').click()
    cy.contains('Your Cart is Empty').should('be.visible')
  })

  it('should persist cart state in sessionStorage', () => {
    cy.get('.product-card').first().click()
    cy.contains('Add to My Cart').click()
    cy.reload()
    cy.get('.badge').should('contain', '1')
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
    cy.get('.nav-link').contains('Cart').click()
    cy.contains('Your Cart is Empty').should('be.visible')
    cy.contains('Continue Shopping').should('be.visible')
  })

  it('should clear filters', () => {
    cy.get('.filter-chip').first().click()
    cy.wait(500)
    cy.url().should('include', 'categories')
    cy.contains('Clear All').click()
    cy.url().should('not.include', 'categories')
  })

  it('should sort products by price low to high', () => {
    cy.get('.product-card').should('have.length.greaterThan', 0)
    cy.get('#sort-select').select('price-low')
    cy.wait(500)
    
    cy.get('.product-price').then($prices => {
      const prices = [...$prices].map(el => {
        const text = el.textContent.replace('$', '').trim()
        return parseFloat(text)
      })
      
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.lte(prices[i + 1])
      }
    })
  })

  it('should sort products by price high to low', () => {
    cy.get('.product-card').should('have.length.greaterThan', 0)
    cy.get('#sort-select').select('price-high')
    cy.wait(500)
    
    cy.get('.product-price').then($prices => {
      const prices = [...$prices].map(el => {
        const text = el.textContent.replace('$', '').trim()
        return parseFloat(text)
      })
      
      for (let i = 0; i < prices.length - 1; i++) {
        expect(prices[i]).to.be.gte(prices[i + 1])
      }
    })
  })

  it('should sort products by name A to Z', () => {
    cy.get('.product-card').should('have.length.greaterThan', 0)
    cy.get('#sort-select').select('name-asc')
    cy.wait(500)
    
    cy.get('.product-title').then($titles => {
      const titles = [...$titles].map(el => el.textContent.trim().toLowerCase())
      
      for (let i = 0; i < titles.length - 1; i++) {
        expect(titles[i].localeCompare(titles[i + 1])).to.be.lte(0)
      }
    })
  })

  it('should sort products by name Z to A', () => {
    cy.get('.product-card').should('have.length.greaterThan', 0)
    cy.get('#sort-select').select('name-desc')
    cy.wait(500)
    
    cy.get('.product-title').then($titles => {
      const titles = [...$titles].map(el => el.textContent.trim().toLowerCase())
      
      for (let i = 0; i < titles.length - 1; i++) {
        expect(titles[i].localeCompare(titles[i + 1])).to.be.gte(0)
      }
    })
  })

  it('should display correct product count', () => {
    cy.get('.product-card').its('length').then((count) => {
      cy.contains(`${count} products available`).should('be.visible')
    })
  })

  it('should toggle mobile menu', () => {
    cy.viewport(375, 667)
    cy.get('.navbar-toggler').click()
    cy.get('.navbar-collapse').should('have.class', 'show')
    cy.get('.nav-link').contains('Home').should('be.visible')
  })

  it('should maintain filters when navigating back from product detail', () => {
    // Apply filter
    cy.get('.filter-chip').first().click()
    cy.wait(1000)
    cy.url().should('include', 'categories')
    
    // Navigate to product detail
    cy.get('.product-card').first().click()
    cy.url().should('match', /\/product\/\d+\/details/)
    
    // Go back
    cy.go('back')
    
    // Verify filter is still applied
    cy.url().should('include', 'categories')
    cy.get('.filter-chip.active').should('exist')
  })

  it('should show quick add button exists on product cards', () => {
    cy.get('.product-card').first().within(() => {
      cy.get('.quick-add-btn').should('exist')
    })
  })

  it('should disable quick add button after adding to cart', () => {
    cy.get('.product-card').first().within(() => {
      cy.get('.quick-add-btn').click({ force: true })
    })
    cy.wait(300)
    cy.get('.product-card').first().within(() => {
      cy.get('.quick-add-btn').should('contain', 'In Cart')
      cy.get('.quick-add-btn').should('be.disabled')
    })
  })

  it('should filter by multiple categories', () => {
    cy.get('.filter-chip').eq(0).click()
    cy.wait(500)
    cy.get('.filter-chip').eq(1).click()
    cy.wait(1000)
    
    cy.url().should('include', 'categories=')
    cy.get('.product-card').should('have.length.greaterThan', 0)
  })
})

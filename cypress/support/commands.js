
Cypress.Commands.add('clearCart', () => {
  cy.window().then((win) => {
    win.sessionStorage.clear()
  })
})

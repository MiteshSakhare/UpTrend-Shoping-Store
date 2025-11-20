Cypress.Commands.add('clearAllSessionStorage', () => {
  cy.window().then((win) => {
    win.sessionStorage.clear()
  })
})

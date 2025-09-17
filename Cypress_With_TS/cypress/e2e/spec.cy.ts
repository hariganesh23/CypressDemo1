describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://google.com')
    cy.get('.gLFyf').type('automation step by step{enter}')
  })
})


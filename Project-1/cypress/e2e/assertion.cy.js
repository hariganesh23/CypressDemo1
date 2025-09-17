///<reference types ="cypress"/>

describe('demo test', () => {
    it('Learning assertions', () => {
      cy.visit('https://example.cypress.io/')
      cy.contains('get').click()
      cy.get('#query-btn')
        .should('contain', 'Button')
        .should('have.text','query-btn')
        .should('be.enabled')

      let button = cy.get('#query-btn')
      expect(button).to.be.equal('Button')  

    })
  })
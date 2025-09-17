///<reference types = "cypress"/>

describe('test', ()=>{
    it('sign up', ()=>{
    cy.fixture('signUp.json').then((data)=> {
        cy.get('firstName').text(data.firstName)
        cy.get('lastName').text(data.lastName)
        cy.get('addresLine1').text(data.addresLine1)
        cy.get('addresLine2').text(data.addresLine2)
        cy.get('City').click()
        cy.get('AR').click()
    })
    })
})
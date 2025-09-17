///<reference types ="cypress"/>
import { menuOptions } from "../testData/loginData"
import { LoginPage } from "../pages/loginPage"

const loginPage = new LoginPage

describe('demo', () => {

    beforeEach('login', () => {
        cy.fixture('example.json').then((data) => {
            loginPage.navigate(data.url)
            loginPage.login(data.userName, data.password)
        })


    })

    it('test1', () => {


        cy.get('.oxd-topbar-header-title').should('contain', 'Dashboard')
        cy.get('.oxd-topbar-header-title').should('be.visible')
            .and('contain', 'Dashboard')

        cy.get(':nth-child(1) > .oxd-sheet > .orangehrm-dashboard-widget-header > .orangehrm-dashboard-widget-name > .oxd-text')
            .should('have.text', 'Time at Work')
        cy.get(':nth-child(6) > .oxd-main-menu-item').should('not.be.disabled')



        cy.get('.oxd-main-menu-item').each((item, index, list) => {
            expect(list).to.have.length(11)
            cy.wrap(item).should('contain.text', menuOptions[index])
        })
    })

})
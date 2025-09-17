///<reference types ="cypress"/>
import { DashboardPage } from "../pages/dashboard_page"
import { LoginPage } from "../pages/login_page"
// import {loginCredentails} from "../testData/loginData"

const loginPage = new LoginPage
const dashboardPage = new DashboardPage


describe('demo test', () => {

  beforeEach(() => {

 

    cy.fixture('example.json').then((loginData) => {
      cy.visit(loginData.url)
      cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input').type(loginData.userName)
      cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input').type(loginData.password)
    })
    cy.get('.oxd-button').click()
    cy.contains('Admin').click()

  })

  it('test 1', () => {


    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/admin/users?limit=50&offset=0&sortField=u.userName&sortOrder=ASC').as('users')

    cy.intercept('GET', 'https://opensource-demo.orangehrmlive.com/web/index.php/core/i18n/messages').as('message')

    cy.wait('@users').its('response.statusCode').should('eq', 200)
    // .its('response.statusMessage').should('eq', 'OK')


    cy.get('@users').then(newUser => {
      cy.log(newUser)
      cy.log(newUser.response.statusMessage)
      expect(newUser.response.statusMessage).to.eql('OK')

    })
    cy.get('.orangehrm-header-container > .oxd-button').should('be.enabled')

    cy.get('.orangehrm-header-container > .oxd-button').as('addButton').then(function () {

      this.addButton.click()

    })

  })
  it('test2', () => {
    cy.contains('Add').click()
  })


})
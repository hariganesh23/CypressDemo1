///<reference types ="cypress"/>
import { LoginPages } from "../pages/loginPages"

const loginPages = new LoginPages

describe('testDemo', () => {
    beforeEach('login', () => {
        cy.fixture('example.json').then((data)=>{
            loginPages.navigate(data.url)
            loginPages.login(data.userName, data.password)

        })
        
    })

    it('test case 1', () => {
        const array = ["test", "demo", "cypress", "wrap"]

        cy.wrap(array).should('contain', 'cypress')
    })

})
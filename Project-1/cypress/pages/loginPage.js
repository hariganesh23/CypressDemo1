export class LoginPage{

    loginPage_userName = ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input'
    loginPage_password = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input'
    loginPage_loginButton = '.oxd-button'

    
    
    navigate(url){
        cy.visit(url)
    
    }

    login(userName, password){
        cy.get(this.loginPage_userName).type(userName)
        cy.get(this.loginPage_password).type(password)
        cy.get(this.loginPage_loginButton).click()
    }
}
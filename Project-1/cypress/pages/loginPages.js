export class LoginPages{

    login_userName = ':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input'
    login_password = ':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-input'
    login_button = '.oxd-button'

navigate(url){
    cy.visit(url)
}

login(userName, password){
    cy.get(this.login_userName).type(userName)
    cy.get(this.login_password).type(password)
    cy.get(this.login_button).click()
}

}
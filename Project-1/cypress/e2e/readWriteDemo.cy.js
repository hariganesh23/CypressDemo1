

beforeEach(() => {
    cy.log('Before ea ch  test')
})
it('read file using fixture', () => {
    cy.fixture('example.json').then((data) => {
        cy.log(data.name)
        cy.log(data.email)


        cy.log(data.name)
        let dataname = data.email 
        cy.log(dataname)
    })


})

it('read file using readfile', () => {
    cy.readFile('./cypress/fixtures/example.json').then((testData) => {
        cy.log(testData.name)
    })
})


import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

// OBSERVAÇÃO: O Cypress não possui a funcionalidade de validar novas abas/janelas abertas, mas esse comportamento pode ser simulado, como feito no código abaixo:

Given('que eu estou na página chamada Browser Windows', () => {

  cy.acessaPagina('Alerts, Frame & Windows','/browser-windows','div[id="browserWindows"]')

})

When('eu clico no botão para abrir uma nova janela', () => {

  cy.window().then((win) => {
    cy.stub(win, 'open').as('novaJanela')
  })

  cy.get('button[id="windowButton"]').click()

})

Then('uma nova janela deve ser aberta', () => {

  cy.get('@novaJanela').should('have.been.calledWithMatch', '/sample', '_blank')

})

Then('a página de destino deve mostrar a mensagem correta', () => {

  cy.get('@novaJanela').then((stub) => {
    const novaUrl = stub.firstCall.args[0]
    cy.visit(novaUrl)
  })

  cy.contains('This is a sample page').should('be.visible')

  cy.go('back')

})
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que eu estou na página chamada Progress Bar', () => {

  cy.acessaPagina('Widgets','/progress-bar','div[id="progressBarContainer"]'
  )

})

When('eu inicio a barra de progresso e paro em {int} por cento', (percentage) => {

  cy.get('button[id="startStopButton"]').click()

  cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', String(percentage))

  cy.get('button[id="startStopButton"]').click()

})

Then('o progresso da barra deve permanecer em {int} por cento', (percentage) => {

  cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', String(percentage))

  cy.get('button[id="startStopButton"]').should('have.text', 'Start')

})

When('eu retomo a barra de progresso', () => {

  cy.get('button[id="startStopButton"]').click()

})

Then('o progresso da barra deve atingir {int} por cento', (percentage) => {

  cy.get('#progressBar .progress-bar', { timeout: 30000 }).should('have.attr', 'aria-valuenow', String(percentage))

  cy.get('#progressBar').should('contain.text', `${percentage}%`)

})

When('eu reseto a barra de progresso', () => {

  // OBSERVAÇÃO: Não consegui encontrar um lógica para que a barra não inicie novamente sozinha depois de clicar em resetar
  // somente com cy.wait() explícito foi possível

  cy.wait(70)

  cy.get('button[id="resetButton"]').click()

})

Then('o progresso da barra deve retornar para {int} por cento', (percentage) => {

  cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', String(percentage))

})

Then('o botão de iniciar progresso deve estar disponível', () => {

  cy.get('button[id="startStopButton"]').should('be.visible').and('be.enabled').and('have.text', 'Start')

})


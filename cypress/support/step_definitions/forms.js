import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

Given('que eu estou na página de formulário de registro de estudante', () => {

  cy.acessaPagina('Forms','/automation-practice-form','form[id="userForm"]')

})

When('eu preencho o formulário de estudante com dados válidos', () => {

  cy.fixture('forms.json').then((user) => {

    cy.preencheFormularioEstudante(user)

  })

})

When('eu envio o formulário de registro de estudante', () => {

  cy.get('button[type="submit"]').click()

})

Then('eu devo ver a confirmação de registro', () => {

  cy.get('div[class="modal-dialog modal-lg"]').should('be.visible').and('contain', 'Thanks for submitting the form')

})

When('eu altero o número de celular para {string}', (celular) => {

  cy.get('input[id="userNumber"]').clear()

  cy.get('input[id="userNumber"]').realClick()

  cy.realType(celular)

  cy.get('input[id="userNumber"]').should('have.value', celular)

})

Then('o formulário de registro não pode ser enviado', () => {

  cy.get('div[class="modal-dialog modal-lg"]').should('not.exist')

  cy.get('form[id="userForm"]').should('be.visible')

})

Then('o campo celular deve estar inválido', () => {

  cy.get('input[id="userNumber"]').should(($input) => {

    expect($input[0].validity.valid).to.equal(false)

    expect($input[0].validity.tooShort).to.equal(true)

  })

})

Then('os campos obrigatórios devem estar inválidos', () => {

  const camposObrigatorios = ['input[id="firstName"]','input[id="lastName"]','input[id="userNumber"]']

  camposObrigatorios.forEach((campo) => {

    cy.get(campo).should(($input) => expect($input[0].validity.valueMissing).to.equal(true))

  })

})
// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('acessaPagina', (tipo, rota, seletor) => {

    cy.visit('https://demoqa.com/')
    cy.contains('.card-body', tipo).click()
    cy.get(`a[href="${rota}"]`).should('be.visible').click()
    cy.url().should('include', rota)
    cy.get(seletor).should('be.visible')

})

Cypress.Commands.add('preencheFormulario', (user) => {

  cy.get('input[id="firstName"]').type(user.firstName)
  cy.get('input[id="lastName"').type(user.lastName)
  cy.get('input[id="userEmail"]').type(user.email)
  cy.get('input[id="age"]').type(user.age)
  cy.get('input[id="salary"]').type(user.salary)
  cy.get('input[id="department"]').type(user.department)

})

Cypress.Commands.add('preencheFormularioEstudante', (user) => {

    cy.get('input[id="firstName').type(user.firstName)
    cy.get('input[id="lastName').type(user.lastName)
    cy.get('input[id="userEmail').type(user.email)

    cy.contains('#genterWrapper label', user.gender).click()

    cy.get('input[id="userNumber"]').type(user.mobile)
    cy.get('input[id="dateOfBirthInput"]').click()

    cy.get('div[class="react-datepicker"]').should('be.visible')

    // Selecionando a data de nascimento

    cy.get('.react-datepicker__year-select')
      .select(user.birthDate.year)

    cy.get('.react-datepicker__month-select').select(user.birthDate.month)

    cy.contains('.react-datepicker__week', user.birthDate.day).click()

    // Selecionando disciplinas

    user.subjects.forEach((subject) => {

      cy.get('input[id="subjectsInput"]').type(subject)

      cy.get('.subjects-auto-complete__menu').should('be.visible').contains(subject).click()

    })

    // Selecionando hobbies

    user.hobbies.forEach((hobby) => {
      cy.contains('#hobbiesWrapper label', hobby).click()
    })

    // Upload e endereço

    cy.get('input[id="uploadPicture"]').selectFile('cypress/fixtures/test.txt')

    cy.get('textarea[id="currentAddress"]').type(user.address)

    // Selecionando Estado e Cidade

    cy.contains('div[id="stateCity-wrapper"]', 'Select State').click()

    cy.get('div[id="react-select-3-listbox"]').should('be.visible').contains(user.state).click()

    cy.contains('div[id="react-select-4-placeholder"]', 'Select City').click({ force: true })

    cy.get('div[id="react-select-4-listbox"]').should('be.visible').contains(user.city).click()

})
import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'

// Scenario: Criando, atualizando e excluindo um registro com sucesso

Given('que estou na página chamada Web Tables', () => {

  cy.viewport(1920, 1080)

  cy.acessaPagina('Elements','/webtables','div[class="web-tables-wrapper"]')

  cy.fixture('elements.json').as('userData')

})

When('eu crio um novo registro com dados válidos', () => {

  cy.get('button[id="addNewRecordButton"]').click()

  cy.get('div[class="modal-dialog modal-lg"]').should('be.visible').and('contain', 'Registration Form')

  cy.get('@userData').then(({ user }) => cy.preencheFormulario(user))

  cy.get('button[type="submit"]').click()

})

Then('o novo registro deve ser exibido na tabela', () => {

  cy.get('@userData').then(({ user }) => {

    cy.contains('tbody tr', user.email)
      .should('be.visible')
      .and('contain', user.firstName)
      .and('contain', user.lastName)
      .and('contain', user.age)
      .and('contain', user.salary)
      .and('contain', user.department)

  })

})

When('eu atualizo o registro criado', () => {

  cy.get('@userData').then(({ user, updatedUser }) => {

    cy.contains('tbody tr', user.email).find('span[title="Edit"]').click()

    cy.get('input[id="firstName"]').clear().type(updatedUser.firstName)

    cy.get('button[type="submit"]').click()

  })

})

Then('a informação atualizada deve ser exibida na tabela', () => {

  cy.get('@userData').then(({ user, updatedUser }) => {

    cy.contains('tbody tr', user.email).should('be.visible').and('contain', updatedUser.firstName)

  })

})

When('eu excluo o registro criado', () => {

  cy.get('@userData').then(({ user }) => cy.contains('tbody tr', user.email).find('span[title="Delete"]').click())

})

Then('o registro excluído não deve ser mais exibido na tabela', () => {

  cy.get('@userData').then(({ user }) => cy.contains('tbody tr', user.email).should('not.exist'))

})

// Scenario (bônus): Criando e excluindo registros dinamicamente

When('eu crio 12 novos registros dinamicamente', (quantity) => {

  // Lógica para criação de registros dinâmicos

  const executionId = Date.now()
  const users = Array.from({ length: quantity }, (_, index) => ({

    firstName: `Usuário${index + 1}`,
    lastName: 'Automação',
    email: `user${index + 1}.${executionId}@teste.com`,
    age: String(20 + index),
    salary: String(2000 + index * 100),
    department: 'QA'

  }))

  cy.wrap(users).as('createdUsers')

  cy.wrap(users).each((user) => {

    cy.get('button[id="addNewRecordButton"]').click()

    cy.get('div[class=".modal-dialog"]').should('be.visible')

    cy.preencheFormulario(user)

    cy.get('button[type="submit"]').click()

    cy.get('div[class=".modal-dialog"]').should('not.exist')

  })

})

Then('todos os registros criados devem ser exibidos na tabela', () => {

  cy.get('select[class="form-control"]').select('20').should('have.value', '20')

  cy.get('@createdUsers').each((user) => {

    cy.get('input[id="searchBox"]').clear().type(user.email)

    cy.contains('tbody tr', user.email)
      .should('be.visible')
      .and('contain', user.firstName)
      .and('contain', user.lastName)
      .and('contain', user.age)
      .and('contain', user.salary)
      .and('contain', user.department)

  })

  cy.get('input[id="searchBox"]').clear()

})

When('eu excluo todos os registros criados dinamicamente', () => {

  cy.get('@createdUsers').each((user) => {

    cy.get('tbody').then(($tbody) => {

      const registroExiste = [...$tbody.find('tr')].some(row => row.innerText.includes(user.email))

      if (registroExiste) {

        cy.contains('tbody tr', user.email).find('span[title="Delete"]').click()

        cy.contains('tbody tr', user.email).should('not.exist')

      } else {

        cy.log(`Registro já excluído: ${user.email}`)

      }

    })

  })

})

Then('nenhum dos registros criados dinamicamente devem permanecer na tabela', () => {

  cy.get('@createdUsers').each((user) => cy.contains('tbody tr', user.email).should('not.exist'))

  cy.get('tbody tr').should('have.length', 3)

  cy.contains('tbody tr', 'cierra@example.com').should('be.visible')

  cy.contains('tbody tr', 'alden@example.com').should('be.visible')

  cy.contains('tbody tr', 'kierra@example.com').should('be.visible')

})

// Scenario Outline (negativo): Tentando criar um registro com dados inválidos

When('eu preencho o formulário com dados válidos', () => {

  cy.get('tbody tr').its('length').as('contadorRegistrosIniciais', { type: 'static' })

  cy.get('button[id="addNewRecordButton"]').click()

  cy.get('div[class="modal-dialog modal-lg"]').should('be.visible').and('contain', 'Registration Form')

  cy.get('@userData').then(({ user }) => cy.preencheFormulario(user))

})

When('eu altero o campo {string} para {string}', (campo, valor) => {

  cy.get(`#${campo}`).clear()

  if (valor !== '') {

    cy.get(`#${campo}`).type(valor)

  }

  cy.get(`#${campo}`).should('have.value',valor)

})

When('eu envio o formulário de registro', () => {

  cy.get('div[class="modal-dialog modal-lg"]').find('button[type="submit"]').click()

})

Then('o registro não deve ser criado', () => {

  cy.get('div[class="modal-dialog modal-lg"]').should('be.visible')

  cy.get('@contadorRegistrosIniciais').then((contador) => cy.get('tbody tr').should('have.length', contador))

})

Then('o campo {string} deve ser inválido', (campo) => {

  cy.get(`#${campo}`).should(($input) => expect($input[0].validity.valid).to.equal(false))

})
/// <reference types="cypress" />

describe('Desafio: Fluxo básico de testes', () => {

  it('Forms', () => {
    cy.visit('https://demoqa.com/')

    // Acessando o formulário de cadastro
    cy.contains('div[class="card-body"]','Forms').click()
    cy.url().should('include','/forms')
    cy.contains('div[class="element-group"] li','Practice Form').click()
    cy.url().should('include','/automation-practice-form')
    cy.get('form[id="userForm"]').should('be.visible')
    // ---

    // Preenchendo campos do formulários (Custom Commands depois)
    cy.get('input[id="firstName"]').type('Teste Automação Primeiro Nome')
    cy.get('input[id="lastName"]').type('Teste Automação Último Nome')
    cy.get('input[id="userEmail"]').type('teste@teste.com')
    cy.contains('div[id="genterWrapper"] label','Male').click()
    cy.get('input[id="userNumber"]').type('123456789')
    cy.get('input[id="dateOfBirthInput"]').click()
    cy.get('div[class="react-datepicker"]').should('be.visible')

    // --- Selecionando a data no calendário
    cy.get('select[class="react-datepicker__year-select"]').select('2000')
    cy.get('select[class="react-datepicker__month-select"]').select('April')
    cy.contains('div[class="react-datepicker__week"]','5').click()
    // --- ---

    cy.get('input[id="subjectsInput"]').type('Computer')
    cy.get('div[class="subjects-auto-complete__menu css-1nmdiq5-menu"').should('be.visible').and('contain','Computer Science').click()
    cy.contains('div[id="hobbiesWrapper"] label','Sports').click()
    cy.contains('div[id="hobbiesWrapper"] label','Reading').click()
    cy.get('input[id="uploadPicture"]').selectFile('cypress/fixtures/test.txt')
    cy.get('textarea[id="currentAddress"]').type('Testando TextArea com conteudo qualquer depois mudar para fixtures')

    // --- Lógica para selecionar Estado e Cidade
    cy.contains('div[id="stateCity-wrapper"]','Select State').click()
    cy.get('div[id="react-select-3-listbox"]').should('be.visible').and('contain','Haryana').click()
    cy.contains('div[id="react-select-4-placeholder"]','Select City').click({ force: true })
    cy.get('div[id="react-select-4-listbox"').should('be.visible').and('contain','Panipat').click()
    // --- ---

    cy.get('button[type="submit"]').click()
    cy.get('div[class="modal-dialog modal-lg"]').should('be.visible').and('contain','Thanks for submitting the form')
    // ---

    // Adicionar validação de campos no modal de sucesso (Se der tempo!)

  })

  it.only('Alerts, Frame & Windows', () => {

    cy.visit('https://demoqa.com/')

    // Acessando a página de Alerts, Frame & Windows
    cy.contains('div[class="card-body"]','Alerts, Frame & Windows').click()
    cy.contains('div[class="element-group"] li','Browser Windows').click()
    cy.url().should('include','/browser-windows')
    cy.get('div[id="browserWindows"]').should('be.visible')
    // ---

    // Criando o Stub depois da navegação
    cy.window().then((pop) => {
      cy.stub(pop, 'open').as('novaJanela')
    })

    cy.get('button[id="windowButton"]').click()

    // Cypress nativamente não da suporte para novas abas/janelas abertas, mas é possivel simular o comportamento

    // Validando se ao clicar no botão, uma nova janela é aberta com suas devidas propriedades/parãmetros
    cy.get('@novaJanela').should('have.been.calledWithMatch', '/sample', '_blank')
    // ---

    // Simulando comportamento de abertura de nova janela, validando seu conteúdo e fechando a página
    cy.get('@novaJanela').then((stub) => {
      const openedUrl = stub.firstCall.args[0]
      cy.visit(`https://demoqa.com${openedUrl}`) // Melhorar essa lógica não esqueceeeee
    })

    cy.contains('This is a sample page').should('be.visible')
    cy.go('back')
    // ---

  })

})
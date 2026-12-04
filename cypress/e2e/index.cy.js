/// <reference types="cypress" />

describe('Desafio: Fluxo básico de testes', () => {

  before(() => {
    cy.realDragInit()
  })

  it('Forms', () => {
    cy.visit('https://demoqa.com/')

    // Acessando o formulário de cadastro
    cy.contains('div[class="card-body"]','Forms').click()
    cy.url().should('include','/forms')
    cy.get('a[href="/automation-practice-form"]').should('be.visible').click()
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

  it('Alerts, Frame & Windows', () => {

    cy.visit('https://demoqa.com/')

    // Acessando a página de Alerts, Frame & Windows
    cy.contains('div[class="card-body"]','Alerts, Frame & Windows').click()
    cy.get('a[href="/browser-windows"]').should('be.visible').click()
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

  it('Elements', () => {

    cy.viewport(1280, 720)

    cy.visit('https://demoqa.com/')

    // Acessando a página de Elements
    cy.contains('div[class="card-body"]','Elements').click()

    cy.get('a[href="/webtables"]').should('be.visible').click()

    cy.url().should('include','/webtables')
    cy.get('div[class="web-tables-wrapper"]').should('be.visible')
    // ---

    cy.get('button[id="addNewRecordButton"]').click()
    cy.get('div[class="modal-dialog modal-lg"]').should('be.visible').and('contain','Registration Form')

    // Preechendo campos do formulário
    cy.get('input[id="firstName"]').type('Nome')
    cy.get('input[id="lastName"]').type('Sobrenome')
    cy.get('input[id="userEmail"]').type('teste@teste.com')
    cy.get('input[id="age"]').type('20')
    cy.get('input[id="salary"]').type('200')
    cy.get('input[id="department"]').type('Departamento')
    // ---

    cy.get('button[type="submit"]').click()
    cy.get('div[class="web-tables-wrapper"] tbody').should('contain','teste@teste.com')

    // Editando registro no formulário
    cy.contains('tbody tr','teste@teste.com').find('span[title="Edit"]').click()
    cy.get('input[id="firstName"]').clear().type('Novo Nome')
    cy.get('button[type="submit"]').click()
    // ---

    // Validando edição de registro
    cy.get('tbody tr').should('be.visible').and('contain','Novo Nome')

    // Removendo registro cirado no formulário
    cy.contains('tbody tr','Novo Nome').find('span[title="Delete"]').click()
    cy.contains('tbody tr','Novo Nome').should('not.exist')
  })

  it('Widgets', () => {

    cy.viewport(1280, 720)

    cy.visit('https://demoqa.com/')

    // Acessando a página de Widgets
    cy.contains('div[class="card-body"]','Widgets').click()
    cy.get('a[href="/progress-bar"]').should('be.visible').click()
    cy.url().should('include','/progress-bar')
    cy.get('div[id="progressBarContainer"]').should('be.visible')
    // ---

    // Aguarda atingir 25%
    cy.get('#startStopButton').click()
    cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', '25')

    // Parando o progresso da barra em 25%
    cy.get('#startStopButton').click()
    cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', '25')

    // Clicando no botão para encher o restante da barra até 100%
    cy.get('#startStopButton').click()
    cy.get('#progressBar .progress-bar', { timeout: 30000 }).should('have.attr', 'aria-valuenow', '100')
    //cy.get('#progressBar .progress-bar', { timeout: 30000 }).should('have.class', 'bg-success')

    // Validando que progresso chegou ao 100%
    cy.get('#progressBar').should('contain.text', '100%')

    // cy.get('#progressBar .progress-bar').then(($bar) => {
    //   cy.log(`Antes do reset: ${$bar.attr('aria-valuenow')}`)
    // })

    // // Aguarda a aplicação
    // cy.wait(1000)

    // // Executa o reset
    // cy.get('#resetButton').click()

    // // Captura o valor inicial
    // cy.get('#progressBar .progress-bar').then(($bar) => {
    //   cy.log(`Após reset: ${$bar.attr('aria-valuenow')}`)
    // })

    // // Observa o progresso após 500 ms
    // cy.wait(500)

    // cy.get('#progressBar .progress-bar').then(($bar) => {
    //   cy.log(`Após 500ms: ${$bar.attr('aria-valuenow')}`)
    // })

    // // Observa o progresso após mais 500 ms
    // cy.wait(500)

    // cy.get('#progressBar .progress-bar').then(($bar) => {
    //   cy.log(`Após 1000ms: ${$bar.attr('aria-valuenow')}`)
    // })

    cy.wait(70)

    //Resetando o progresso da barra
    cy.get('button[id="resetButton"]').click()

    // Validando que progresso da barra foi resetado
    cy.get('#progressBar .progress-bar').should('have.attr', 'aria-valuenow', '0')
    cy.get('button[id="startStopButton"]').should('have.text','Start')

  })

  it('Interactions', () => {
    cy.viewport(1280, 720)

    cy.visit('https://demoqa.com/')

    cy.contains('div[class="card-body"]', 'Interactions').click()
    cy.get('a[href="/sortable"]').should('be.visible').click()

    cy.realDragRewarm()

    cy.get('.vertical-list-container .list-group-item')
      .first()
      .scrollIntoView()
      .should('be.visible')

    cy.realDragAndDrop(
      '.vertical-list-container .list-group-item:first-child',
      '.vertical-list-container .list-group-item:last-child'
    )

    cy.realDragAndDrop(
      '.vertical-list-container .list-group-item:last-child',
      '.vertical-list-container .list-group-item:first-child'
    )

    cy.get('.vertical-list-container .list-group-item')
    .then(($items) => {
      const order = [...$items].map(item => item.innerText.trim())

      cy.log(order.join(' → '))

      expect(order).to.deep.equal([
        'One',
        'Two',
        'Three',
        'Four',
        'Five',
        'Six'
      ])
    })
  })

})
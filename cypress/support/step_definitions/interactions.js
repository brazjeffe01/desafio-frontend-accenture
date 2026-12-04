import { Given, When, Then, Before } from '@badeball/cypress-cucumber-preprocessor'

Before({ tags: '@dragAndDrop' }, () => {

  cy.realDragInit()

})

Given('que eu estou na página Sortable', () => {

  cy.acessaPagina('Interactions','/sortable','div[id="sortableContainer"]')

  cy.realDragRewarm()

  cy.get('.vertical-list-container .list-group-item').first().scrollIntoView().should('be.visible')

})

When('eu movo o primeiro item para a última posição', () => {

  cy.realDragAndDrop('.vertical-list-container .list-group-item:first-child','.vertical-list-container .list-group-item:last-child')

})

Then('o primeiro item deve ser movido para o final da lista', () => {

  // Bug Windows
  // cy.get('.vertical-list-container .list-group-item')
  //   .then(($items) => {

  //     const order = [...$items].map(item => item.innerText.trim())

  //     cy.log(`Actual order: ${order.join(' → ')}`)

  //     console.log('Actual order:', order)

  //   })
  // ---

  cy.get('.vertical-list-container .list-group-item')
    .should(($items) => {

      const order = [...$items].map(item => item.innerText.trim())

      expect(order, `Actual order: ${order.join(' → ')}`).to.deep.equal(['Two','Three','Four','Five','Six','One'])

    })

})

When('eu movo o último item para a primeira posição', () => {

  cy.realDragAndDrop('.vertical-list-container .list-group-item:last-child','.vertical-list-container .list-group-item:first-child')

})

Then('a ordem original da lista deve ser restaurada', () => {

  cy.get('.vertical-list-container .list-group-item').should(($items) => {

      const order = [...$items].map(item => item.innerText.trim())

      expect(order).to.deep.equal(['One','Two','Three','Four','Five','Six'])

    })

})
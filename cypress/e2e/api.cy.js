describe('Teste API Trello', () => {

  it('Deve validar status 200 e exibir o name da lista', () => {

    cy.request('https://api.trello.com/1/actions/592f11060f95a3d3d46a987a')
      .then((response) => {

        expect(response.status).to.eq(200)

        const listName = response.body.data.list.name
        cy.log('Nome da lista: ' + listName)

        expect(listName).to.exist

      })

  })

})

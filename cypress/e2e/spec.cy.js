describe('Fluxo completo de compra', () => {

  it('Deve realizar login, buscar produto, adicionar ao carrinho e validar', () => {

    // Acessar site
    cy.visit('https://www.automationexercise.com/login')

    // Login
    cy.get('input[data-qa="login-email"]').type('teste2024@teste.com.br')
    cy.get('input[data-qa="login-password"]').type('teste')
    cy.get('button[data-qa="login-button"]').click()

    // Validar login
    cy.contains('Logged in as').should('be.visible')

    // Ir para produtos
    cy.contains('Products').click()

    // Adicionar primeiro produto ao carrinho
    cy.get('.product-overlay').first().invoke('show')
    cy.contains('Add to cart').first().click()

    cy.contains('View Cart').click()

    // Validar que tem produto no carrinho
    cy.get('.cart_description').should('exist')

  })

})

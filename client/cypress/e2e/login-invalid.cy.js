describe('Tentativa de Login com usuario inválido', () => {

    const usuarioValido = {
        email: 'login@test.com',
        senha: 'test123'
    }

    it('Login sem sucesso', () => {

        cy.visit('/')
        cy.get('.undefined').click()
        cy.get('[data-cy="email"]').type(usuarioValido.email)
        cy.get('[data-cy="password"]').type(usuarioValido.senha)
        cy.contains('button', 'Sign in').click()
        cy.contains("Invalid email or password").should('be.visible')

    })
})
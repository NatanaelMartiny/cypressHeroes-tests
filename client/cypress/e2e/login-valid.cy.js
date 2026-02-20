describe('Login com usuario válido', () => {

    const usuarioValido = {
        email: 'admin@test.com',
        senha: 'test123'
    }

    it('Login com sucesso', () => {

        cy.visit('/')
        cy.get('.undefined').click()
        cy.get('[data-cy="email"]').type(usuarioValido.email)
        cy.get('[data-cy="password"]').type(usuarioValido.senha)
        cy.contains('button', 'Sign in').click()

    })
})
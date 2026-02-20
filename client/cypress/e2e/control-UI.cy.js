describe('Controle de permissão', () => {



    it('Control UI', () => {

        const usuarioValido = {
            email: 'admin@test.com',
            senha: 'test123'
        }

        cy.visit('/')
        cy.get('.undefined').click()
        cy.get('[data-cy="email"]').type(usuarioValido.email)
        cy.get('[data-cy="password"]').type(usuarioValido.senha)
        cy.contains('button', 'Sign in').click()
        cy.contains("Create New Hero").should('be.visible')

    })
})

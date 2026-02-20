describe('Criação de novos heróis', () => {

    const usuarioValido = {
        email: 'admin@test.com',
        senha: 'test123'
    }

    const hero = {
        name: 'Armandinho',
        price: '2000',
        fans: '60000',
        saves: '2356',
        powers: 'Strong',
        
    }

    it('Criar novo herói', () => {

        cy.visit('/')
        cy.get('.undefined').click()
        cy.get('[data-cy="email"]').type(usuarioValido.email)
        cy.get('[data-cy="password"]').type(usuarioValido.senha)
        cy.contains('button', 'Sign in').click()
        cy.get('a > .undefined').click()
        cy.get('[data-cy="nameInput"]').type(hero.name)
        cy.get('[data-cy="priceInput"]').type(hero.price)
        cy.get('[data-cy="fansInput"]').type(hero.fans)
        cy.get('[data-cy="savesInput"]').type(hero.saves)
        cy.get('[data-cy="powersSelect"]').select('1')
        cy.contains('button', 'Submit').click()


    })
})
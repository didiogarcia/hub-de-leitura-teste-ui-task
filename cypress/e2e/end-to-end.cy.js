import { faker } from '@faker-js/faker'

describe('Testes End To End do fluxo de cadastro e login', () => {

    beforeEach(() => {
        // Configurações iniciais, se necessário
    })

    it('Deve fazer o cadastro e validar o login com o usuário cadastrado', () => {

        const nome = faker.person.fullName()
        const email = faker.internet.email()
        const telefone = faker.phone.number()
        const senha = 'Teste@123'

        cy.intercept('POST', '**/api/login').as('loginAutomatico')

        cy.visit('/register.html')

        cy.get('#register-form').should('be.visible')

        cy.cadastro(nome, email, telefone, senha)

        cy.get('#alert-container')
            .should('contain', 'Conta criada com sucesso! Fazendo login...')

        cy.wait('@loginAutomatico')

        cy.clearLocalStorage()

        cy.visit('/login.html')

        cy.get('#login-form').should('be.visible')

        cy.login(email, senha)

    })

})
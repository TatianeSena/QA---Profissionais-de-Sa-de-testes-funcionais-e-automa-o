import loginPage from '../pages/loginPage'
import cadastroPage from '../pages/cadastroPage'

const ROTA_CADASTRO = '/saude/paciente/cadastrar'
const ROTA_BUSCA = '/saude/paciente/profissionais/buscar/'

describe('Fluxo de cadastro', () => {
  it('cadastra a pessoa e abre a página de busca', () => {
    cy.env(['USER_EMAIL', 'USER_PASSWORD'])
  .then(({ USER_EMAIL, USER_PASSWORD }) => {
    expect(USER_EMAIL, 'USER_EMAIL configurado')
      .to.be.a('string')
      .and.not.be.empty

    expect(USER_PASSWORD, 'USER_PASSWORD configurado')
      .to.be.a('string')
      .and.not.be.empty

    loginPage.visitar()
    loginPage.clicarCadastrar()

    cy.location('pathname', { timeout: 10000 })
          .should('include', ROTA_CADASTRO)

        cadastroPage.preencher({
          nome: 'T',
          sobrenome: 'S',
          email: USER_EMAIL,
          senha: USER_PASSWORD
        })

        cadastroPage.aceitarTermos()
        cadastroPage.enviar()

        cy.contains('Estamos quase lá', { timeout: 15000 })
          .should('be.visible')

        cy.contains('enviamos um link de verificação')
          .should('be.visible')
      })
  })
})

// Página de cadastro: /saude/paciente/cadastrar/
class CadastroPage {
  campos = {
    nome: '#firstName',
    sobrenome: '#lastName',
    email: '#email',
    confirmarEmail: '#email2',
    senha: '#password1',
    confirmarSenha: '#password2',
    termos: '#acceptedPrivacyDocument',
    maiorIdade: '#is18YearsOldOrMore',
    botaoCadastrar: 'button[type="submit"]'
  }

  preencher({ nome, sobrenome, email, senha }) {
  // Valida os dados antes de começar a preencher
  expect(nome, 'Nome').to.be.a('string').and.not.be.empty
  expect(sobrenome, 'Sobrenome').to.be.a('string').and.not.be.empty
  expect(email, 'E-mail').to.be.a('string').and.not.be.empty
  expect(senha, 'Senha').to.be.a('string').and.not.be.empty

  cy.get(this.campos.nome).type(nome)
  cy.get(this.campos.sobrenome).type(sobrenome)
  cy.get(this.campos.email).type(email)
  cy.get(this.campos.confirmarEmail).type(email)

  cy.get(this.campos.senha).type(senha, { log: false })
  cy.get(this.campos.confirmarSenha).type(senha, { log: false })
}

  aceitarTermos() {
    // force: true porque o checkbox é estilizado e fica coberto por um ícone
    cy.get(this.campos.termos).check({ force: true })
    cy.get(this.campos.maiorIdade).check({ force: true })
  }

  enviar() {
    cy.get(this.campos.botaoCadastrar).should('be.enabled').click()
  }
}

export default new CadastroPage()

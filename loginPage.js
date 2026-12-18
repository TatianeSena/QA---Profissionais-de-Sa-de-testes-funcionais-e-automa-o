class LoginPage {
  visitar() {
    cy.visit('/login/')
  }

  clicarCadastrar() {
    cy.contains('button', /^Criar conta$/i)
      .should('be.visible')
      .and('be.enabled')
      .click()
  }
}

export default new LoginPage()

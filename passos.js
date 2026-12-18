import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor'
import { rotas, el } from '../mapa'

// blur() simula sair do campo, que é quando o site mostra a validação
const digitar = (campo, valor) => cy.get(el[campo]).clear().type(valor, { log: false }).blur()

// Campos que têm uma confirmação: ao alterar um deles, a confirmação recebe o mesmo valor,
// para o erro vir do dado inválido e não da divergência entre os dois campos.
const confirmacoes = { email: 'confirmarEmail', senha: 'confirmarSenha' }
const preencher = (campo, valor) => {
  digitar(campo, valor)
  if (confirmacoes[campo]) digitar(confirmacoes[campo], valor)
}

const preencherCadastro = (email, nome = 'Pessoa', sobrenome = 'Teste') => {
  cy.env(['USER_PASSWORD']).then(({ USER_PASSWORD }) => {
    digitar('nome', nome)
    digitar('sobrenome', sobrenome)
    preencher('email', email)
    preencher('senha', USER_PASSWORD) // precisa cumprir as regras de senha do site
    cy.get(el.termos).check({ force: true })
    cy.get(el.maiorIdade).check({ force: true })
  })
}

Given('que estou na página {string}', (p) => cy.visit(rotas[p]))
Given('que estou autenticada', () => cy.login())
When('acesso a página {string}', (p) => cy.visit(rotas[p]))
When('preencho o cadastro com dados fictícios válidos', () =>
  preencherCadastro(`qa.${Date.now()}@example.com`))
When('preencho o cadastro com um e-mail já existente', () =>
  cy.env(['USER_EMAIL']).then(({ USER_EMAIL }) => preencherCadastro(USER_EMAIL)))
When('preencho {string} com {string}', preencher)
When('clico em {string}', (nome) => cy.get(el[nome]).first().click())
Then('vejo o elemento {string}', (nome) => cy.get(el[nome]).should('be.visible'))
Then('sou direcionada para a página {string}', (p) => cy.location('pathname').should('eq', rotas[p]))
Then('continuo na página {string}', (p) => cy.location('pathname').should('eq', rotas[p]))
When('passo por todos os campos obrigatórios sem preencher', () =>
  ['nome', 'sobrenome', 'email', 'confirmarEmail', 'senha', 'confirmarSenha']
    .forEach((c) => cy.get(el[c]).focus().blur()))
Then('o botão {string} está desabilitado', (nome) => cy.get(el[nome]).should('be.disabled'))
When('preencho o cadastro com nome {string}, sobrenome {string} e o e-mail de teste', (nome, sobrenome) =>
  cy.env(['USER_EMAIL']).then(({ USER_EMAIL }) => preencherCadastro(USER_EMAIL, nome, sobrenome)))
Then('a página de busca abre em até 10 segundos', () =>
  cy.location('pathname', { timeout: 10000 }).should('include', rotas.busca))
# Teste simples de cadastro (Cypress)

1. `npm install`
2. Copie `cypress.env.example.json` para `cypress.env.json` e preencha com e-mail temporário e senha fictícia.
3. `npm run abrir` (interface) ou `npm run testar` (sem interface).

Estrutura:
- `cypress/e2e/cadastro.cy.js`: o teste
- `cypress/pages/`: seletores e ações de cada página (Page Object)
- `cypress.config.js`: URL do site e tamanho da tela (1024×768)

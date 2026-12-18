const { defineConfig } = require('cypress')

module.exports = defineConfig({
  viewportWidth: 1024,
  viewportHeight: 768,
  e2e: {
    baseUrl: 'https://paciente-staging.lacreisaude.com.br',
    specPattern: 'cypress/e2e/**/*.cy.js'
  }
})

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    // Define a URL base do seu frontend
    // Assim, nos testes você pode usar cy.visit('/login') em vez da URL completa
    baseUrl: "http://localhost:5173", 
    
    // Permite que o Cypress ignore erros de segurança (como HTTP vs HTTPS ou certificados locais)
    // Essencial para testes locais
    chromeWebSecurity: false, 
    
    // Define o tamanho da janela de teste (opcional, mas bom para consistência)
    viewportWidth: 1280,
    viewportHeight: 720,

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
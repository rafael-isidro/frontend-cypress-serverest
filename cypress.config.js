const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'https://front.serverest.dev',
    
    setupNodeEvents(on, config) {},
    
    reporter: 'mochawesome',
    reporterOptions: {
      reportDir: 'cypress/reports/mochawesome',
      overwrite: true,
      html: true,
      json: false,
      charts: true,
      reportPageTitle: 'Relatório de Testes - Frontend ServeRest',
      embeddedScreenshots: true,
      inlineAssets: true,
    },
  },
});

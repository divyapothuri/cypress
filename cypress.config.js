const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'trarag',
  defaultCommandTimeout: 6000,
  allowCypressEnv: false,
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
        reportDir: 'cypress/reports/html',
        charts: true,
        reportPageTitle: 'Cypress Automation Report',
        embeddedScreenshots: true,
        inlineAssets: true,
        saveAllAttempts: false
    },

  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      require('cypress-mochawesome-reporter/plugin')(on)
            return config
    },
    specPattern: "cypress/e2e/*.js",
  },
  env: {
    retryAttempts: 2
  }
}); 

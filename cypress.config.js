const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    supportFile: false,
    baseUrl: 'http://127.0.0.1:5500',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    }
  },
  screenshotsFolder: 'cypress/evidencias',
  video: true
});
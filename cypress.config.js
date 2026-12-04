const { defineConfig } = require("cypress");
const { realDragDropPlugin } = require('cypress-real-dnd/plugin');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor')
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor')
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild')

module.exports = defineConfig({
  viewportWidth: 1280,
  viewportHeight: 720,
  blockHosts: [
    '*.doubleclick.net',
    '*.googlesyndication.com',
    '*.googleadservices.com'
  ],
  e2e: {
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config)
      on(
        'file:preprocessor',
        createBundler({
          plugins: [createEsbuildPlugin(config)]
        })
      )
      realDragDropPlugin(on)
      return config
    },
    baseUrl: 'https://demoqa.com',
    specPattern: 'cypress/e2e/**/*.feature',
  },
});

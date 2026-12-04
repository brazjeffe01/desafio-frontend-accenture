const { defineConfig } = require("cypress");
const { realDragDropPlugin } = require('cypress-real-dnd/plugin');

module.exports = defineConfig({
  viewportWidth: 1280,
  viewportHeight: 720,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      realDragDropPlugin(on)
      return config
    },
    baseUrl: 'https://demoqa.com',
  },
});

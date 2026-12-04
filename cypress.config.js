const { defineConfig } = require("cypress");
const { realDragDropPlugin } = require('cypress-real-dnd/plugin');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      realDragDropPlugin(on)
      return config
    },
  },
});

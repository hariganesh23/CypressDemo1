const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "jowtmg",
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    "watchForFileChanges": false,
    "reporter": "mochawesome",
    "reporterOptions": {
      "charts": true,
      "overwrite": false,
      "html": false,
      "json": true,
      "reportDir": "cypress/reports"
    }
    //"defaultCommandTimeout": 5000
  }

});

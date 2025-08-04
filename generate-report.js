// generate-report.js
const reporter = require('cucumber-html-reporter');
const path = require('path');

const options = {
  theme: 'bootstrap',
  jsonFile: path.join(__dirname, 'reports/cucumber_report.json'),
  output: path.join(__dirname, 'reports/cucumber_report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: true,
  metadata: {
    'App Version': '1.0.0',
    'Platform': process.env.PLATFORM || 'Android',
    'Environment': 'Test',
  },
};

reporter.generate(options);
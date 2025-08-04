// cucumber.js
module.exports = {
    default: {
      format: ['json:reports/cucumber_report.json'],
      paths: ['features/*.feature'],
      require: ['step-definitions/*.steps.js', 'support/*.js'],
      worldParameters: {
          platform: process.env.PLATFORM || 'android'
      }
    },
  };
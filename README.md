# Nutrisense Mobile QA Automation

This repository contains automated end-to-end tests for the Nutrisense mobile application using Appium, Cucumber, and WebdriverIO.

## Project Structure

- `features/` - Cucumber feature files describing test scenarios in Gherkin syntax.
- `step-definitions/` - Step definition files implementing the steps in feature files.
- `page-objects/` - Page Object Model files encapsulating UI interactions.
- `support/` - Configuration, hooks, and utility files for test setup and execution.
- `screenshots/` - Screenshots captured during test runs.
- `reports/` - Test execution reports (e.g., Cucumber JSON).
- `wdio.conf.js` - WebdriverIO configuration file.
- `appium-server.js` - Appium server setup script.
- `cucumber.js` - Cucumber configuration file.
- `generate-report.js` - Script to generate test reports.
- `package.json` - Project dependencies and scripts.

## Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)
- Appium
- Android/iOS emulator or real device

### Installation
1. Clone the repository:
   ```powershell
   git clone <repo-url>
   cd nutrisense-mobile-qa
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```

### Running Tests
1. Start the Appium server:
   ```powershell
   node appium-server.js
   ```
2. Run the test suite:
   ```powershell
   npm test
   ```
   Or run specific features:
   ```powershell
   npx cucumber-js features/01\ registrations.feature
   ```

### Generating Reports
After test execution, generate a report:
```powershell
node generate-report.js
```

## Customization
- Update device capabilities in `support/appium.config.js` as needed.
- Add or modify feature files in `features/` to cover new scenarios.
- Implement new step definitions in `step-definitions/`.

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License
This project is licensed under the MIT License.

// step-definitions/login.steps.js
const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const LoginPage = require('../page-objects/login.page');
const World = require('../support/world');
setDefaultTimeout(60000);

When('User tap on {string} button', async function (buttonName) {
  await LoginPage.clickOnButton(buttonName);
});

When('User enter {string} value in {string} field in signin page', async function (value, field) {
  await LoginPage.enterTextInField(value, field);
});

Then('User verify that {string} page is displayed', async function (page) {
  await LoginPage.verifyScreenDisplayed(page);
});

Then('User wait for {string}', async function (time){
  await LoginPage.waitForScreenDisplayed(time);
});

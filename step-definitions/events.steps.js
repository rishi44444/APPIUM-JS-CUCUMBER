const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const EventsPage = require('../page-objects/events.page');
const World = require('../support/world');
setDefaultTimeout(60000);

When('User tap on Open Menu button', async function () {
  await EventsPage.clickOnOpenMenuButton(); 
  });
When('User enter {string} pound in the Value field', async function (value) {
  await EventsPage.enterValueInField(value);
})

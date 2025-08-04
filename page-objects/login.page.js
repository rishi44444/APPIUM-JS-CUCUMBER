const BasePage = require('./Base.page');
const World = require('../support/world'); 

class LoginPage extends BasePage{

  async clickOnButton(name) {
    await(await this.getElementByText(name)).click();
  }

  async getSignInFieldLocatorByField(field) {
    const element = await World.driver.$(`//android.widget.EditText[@resource-id='SigninScreen/${field}']`);
    return element;
  }

  async enterTextInField(value, field) {
    const fieldElement = await this.getSignInFieldLocatorByField(field);
    await fieldElement.setValue(value);
    console.log(`Entered "${value}" into ${field} field.`); // Optional logging
  }
}

module.exports = new LoginPage();
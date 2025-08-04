const BasePage = require('./Base.page');
const World = require('../support/world'); 

class EventsPage extends BasePage{

    MenuButtonSelector = `//android.view.ViewGroup[@content-desc="Open Menu"]`;
    ValueFieldSelector = ``;
    
    async clickOnOpenMenuButton() {
        const openMenuButton = await World.driver.$(this.MenuButtonSelector);
        await openMenuButton.click();
    }

    async enterValueInField(value) {
        const valueField = await World.driver.$(this.ValueFieldSelector);
        await valueField.setValue(value);
    }
}

module.exports = new EventsPage();
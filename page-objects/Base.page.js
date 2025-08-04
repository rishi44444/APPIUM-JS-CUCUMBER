const World = require('../support/world');
const { expect } = require('chai');

class BasePage {

    async getElementByText(text) {
        return await World.driver.$(`//android.widget.TextView[contains(@text,"${text}")]`);
    }

    async getElementByContentDescription(text) {
        return await World.driver.$(`//android.view.ViewGroup[contains(@content-desc, '${text}')]/android.view.ViewGroup`);
    }

    async selectCheckBox(checkBox) {
        await this.andScrollToElementUsingUiScrollable('description', checkBox);
        await (await this.getElementByContentDescription(checkBox)).click();
    }

    async selectCheckBoxBy(type, value) {
        await this.andScrollToElementUsingUiScrollable(type, value);
        if(type=='text')
            await (await this.getElementByText(value)).click();
        else
            await (await this.getElementByContentDescription(value).click());
    }

    async verifyScreenDisplayed(pageContent) {
        const isDisplayed = await this.waitForScreenDisplayed(pageContent)
        expect(isDisplayed).to.equal(true, `Verify ${pageContent} page is displayed`);
    }

    async andScrollToElementUsingUiScrollable(childLocAttr, childLocValue) {
        let uiAutomatorString = `new UiScrollable(new UiSelector().scrollable(true))`;

        let selectorMethod;
        switch (childLocAttr.toLowerCase()) {
            case 'text':
                selectorMethod = `textContains("${childLocValue}")`;
                break;
            case 'description':
                selectorMethod = `descriptionContains("${childLocValue}")`;
                break;
            case 'resourceid':
                selectorMethod = `resourceIdContains("${childLocValue}")`;
                break;
            // Add more cases for other UiSelector attributes as needed
            default:
                throw new Error(`Unsupported attribute: ${childLocAttr}`);
        }

        uiAutomatorString += `.scrollIntoView(new UiSelector().${selectorMethod})`;

        await World.driver.execute('mobile: scroll', {
            strategy: '-android uiautomator',
            selector: uiAutomatorString,
        });
    }

    async waitForScreenDisplayed(pageContent, timeout = 10000) {
        try {
            await World.driver.waitUntil(async () => {
                try {
                    const page = await this.getElementByText(pageContent);
                    const displayed = await page.isDisplayed();
                    console.log(`Element "${pageContent}" found, isDisplayed: ${displayed}`);
                    return displayed;
                } catch (error) {
                    console.log(`Element "${pageContent}" not found.`);
                    return false;
                }
            }, {
                timeout: timeout,
                timeoutMsg: `Screen "${pageContent}" did not become displayed within ${timeout}ms.`,
            });
            console.log(`Screen "${pageContent}" is now displayed.`);
            return true; // Return true if waitUntil succeeds
        } catch (error) {
            console.error(`Error waiting for screen "${pageContent}" to be displayed:`, error);
            return false; // Return false if waitUntil fails
        }
    }

    

}
module.exports = BasePage;

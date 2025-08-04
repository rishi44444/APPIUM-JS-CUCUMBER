const BasePage = require('./Base.page');
const World = require('../support/world'); //Import world if you need it in this file.
const { expect } = require('chai');
const TestUtils = require('../support/test_utils');
const { TouchAction } = require('appium');

class RegistrationsPage extends BasePage {

    eligibleCheckboxSelector = `//android.view.ViewGroup[@content-desc='I confirm that I am eligible for Nutrisense programs*']/android.view.ViewGroup`;
    tncCheckboxXPathSelector = `//android.view.ViewGroup[@content-desc='I agree to the Terms & Conditions, Telehealth Consent, Privacy Policy, Consumer Health Data Privacy Policy']/android.view.ViewGroup`;
    termsAndPolicySelector = `//android.view.ViewGroup[@content-desc='You acknowledge and agree to our Terms of Service, Telehealth Consent, Privacy Policy and Consumer Health Data Privacy Policy']/android.view.ViewGroup`;
    phoneNumberSelector = `//android.widget.EditText[@text='Enter phone number']`;
    optionalConsentSelector = `//android.view.ViewGroup[@content-desc="You consent to automated SMS updates for your video calls. Reply STOP to opt out or HELP for assistance. Standard rates may apply. Consent is optional."]/android.view.ViewGroup`;
    createAccountButtonSelector = `(//android.widget.TextView[@text="Create Account"])[2]`;
    MemberIdSelector = `//android.widget.EditText[@text='Type your answer']`;
    GroupNumberSelector = `//android.widget.EditText[@text="Type your answer"]`;

    get errorMessageSnakBar() { return World.driver.$(`xpath://android.widget.TextView[@resource-id='Snackbar/TitleText']`); }
    get Date() { return World.driver.$(`//android.view.ViewGroup[@content-desc='Select Date']`); }
    get OkButton() { return World.driver.$(`//android.widget.Button[@resource-id='android:id/button1']`); }


    async getSignUpFieldLocatorByField(field) {
        const element = await World.driver.$(`//android.widget.EditText[@resource-id='SignupScreen/${field}']`);
        return element;
    }

    async selectEligibleCheckbox() {
        const eligibleCheckbox = await World.driver.$(this.eligibleCheckboxSelector);
        await eligibleCheckbox.click();
    }

    async selectIAgreeTncCheckbox() {
        await this.andScrollToElementUsingUiScrollable("description", "I agree to the Terms & Conditions");
        const eligibleCheckbox = await World.driver.$(this.tncCheckboxXPathSelector);
        await eligibleCheckbox.click();
    }

    async verifyErrorMessage(msg) {
        const actualMsg = await this.errorMessageSnakBar.getText();
        expect(actualMsg).equal(msg);
    }

    async  clickOnProfile() {
        const x = 122;
        const y = 167;

        // Create pointer actions to tap at the given coordinates
        const pointerAction = [
            {
                type: 'pointer',
                id: 'finger1',
                actions: [
                    { type: 'pointerMove', duration: 0, x, y },
                    { type: 'pointerDown', button: 0 },
                    { type: 'pointerUp', button: 0 }
                ]
            }
        ];

        // Perform the pointer actions (tap)
        await World.driver.performActions(pointerAction);

    }
    async enterTextInField(value, field) {
        switch (field) {
            case "FirstName":
                value = this.getFirstName(value);
                break;
            case "LastName":
                value = this.getLastName(value);
                break;
            case "Email":
                value = this.getEmail(value);
                break;
            case "Password":
                value = this.getPassword(value);
                break;
            default:
                // Handle other cases or throw an error
                break;
        }
        const fieldElement = await this.getSignUpFieldLocatorByField(field);
        await fieldElement.setValue(value);
    }

    getEmail(value) {
        if (value.toLowerCase() === "random") {
            value = `auto-email-${TestUtils.generateRandomString(5)}@nutrisense.io`;
        }
        return value;
    }

    getFirstName(value) {
        if (value.toLowerCase() === "random") {
            value = TestUtils.generateRandomString(5);
        }
        return value;
    }

    getPassword(value) {
        if (value.toLowerCase() === "random") {
            value = TestUtils.generateRandomString(10);
        }
        return value;
    }

    getLastName(value) {
        if (value.toLowerCase() === "random") {
            value = TestUtils.generateRandomString(5);
        }
        return value;
    }

    async enterDate() {
        await this.Date.click();
    }

    async clickOkButton() {
        await this.OkButton.click();
    }

    async selectsTermsAndPolicyCheckbox() {
        const termsAndPolicyCheckbox = await World.driver.$(this.termsAndPolicySelector);
        await termsAndPolicyCheckbox.click();
    }

    async enterPhoneNumber() {
        await World.driver.$(this.phoneNumberSelector).setValue('9156543210');
    }

    async selectOptionalConsentCheckBox() {
        const optionalConsentCheckbox = await World.driver.$(this.optionalConsentSelector);
        await optionalConsentCheckbox.click();
    }

    async clickCreateAccountButton() {
        const createAccountButton = await World.driver.$(this.createAccountButtonSelector);
        await createAccountButton.click();
    }

    async enterMemberId() {
        await World.driver.$(this.MemberIdSelector).setValue('245');
    }

    async enterGroupNumber() {
        await World.driver.$(this.GroupNumberSelector).setValue('45');
    }

}

module.exports = new RegistrationsPage();
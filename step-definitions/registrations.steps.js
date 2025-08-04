const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const RegistrationsPage = require('../page-objects/registrations.page');
const World = require('../support/world');
setDefaultTimeout(60000);

When('User selects the I am eligible checkbox', async function () {
    await RegistrationsPage.selectEligibleCheckbox();
});

When('User enter {string} value in {string} field', async function (value, field) {
    await RegistrationsPage.enterTextInField(value, field);
});

When('User selects the I agree tnc checkbox', async function () {
    await RegistrationsPage.selectIAgreeTncCheckbox();
});

Then('User verify that CGM Programs page is displayed', async function () {
    await RegistrationsPage.verifyScreenDisplayed("Get started with the right program for you.")
});

Then('User selects {string} checkbox', async function (checkBox) {
    await RegistrationsPage.selectCheckBox(checkBox);
});


Then('User verify that {string} error is displayed', async function (msg) {
    await RegistrationsPage.verifyErrorMessage(msg);

}); 

When('User scroll to {string} button', async function (button) {
    await RegistrationsPage.andScrollToElementUsingUiScrollable("text", button);
}); 

When('User click on profile icon', async function (){
  await RegistrationsPage.clickOnProfile();
});

Then('User selects {string} checkbox by {string}', async function(value, type) {
  await RegistrationsPage.selectCheckBoxBy(type, value);
})

Then('User selects {string} checkbox  by {string}', async function(value, type) {
    await RegistrationsPage.selectCheckBoxBy(type, value);

})

When('User tap on Date of birth box', async function() {
    await RegistrationsPage.enterDate();

})

When('User tap on OK button', async function() {
    await RegistrationsPage.clickOkButton();
})

When('User selects the terms and policy checkbox', async function() {
    await RegistrationsPage.selectsTermsAndPolicyCheckbox();
})

When('User enter the phone number', async function() {
    await RegistrationsPage.enterPhoneNumber();
})

When('User selects the optional consent checkbox', async function() {
    await RegistrationsPage.selectOptionalConsentCheckBox();
})

When('User tap on Create Account button', async function() {
    await RegistrationsPage.clickCreateAccountButton();
})

Then('User enter value in Member ID field', async function() {
    await RegistrationsPage.enterMemberId();
})

Then('User enter value in Group Number field', async function() {
    await RegistrationsPage.enterGroupNumber();
})

When('User tap on Back button', async function () {
    await RegistrationsPage.clickOnProfile();
})


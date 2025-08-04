const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber');
const CheckoutPage = require('../page-objects/checkout.page')
setDefaultTimeout(60000);

When('User added the valid payment details', async function () {
    await CheckoutPage.addPaymentDetails();
});

When('User selects a valid shipping address', async function () {
    await CheckoutPage.addShippingAddress();
});
When('User selects a valid shipping address for byos', async function() {
    await CheckoutPage.addShippingAddressForByos();
})

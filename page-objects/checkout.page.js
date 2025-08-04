const BasePage = require("./Base.page");
const World = require('../support/world'); 

class CheckoutPage extends BasePage {

    get addPaymentBtn() { return World.driver.$(`xpath:(//android.widget.TextView[@text="Add"])[1]`); }
    get addShippingAddressBtn() { return World.driver.$(`xpath://android.widget.TextView[@text="Add"]`); }
    get cardNumber() { return World.driver.$(`xpath://android.widget.EditText[@resource-id="com.nutrisense.alpha:id/card_number_edit_text"]`); }
    get cardExpiry() { return World.driver.$(`xpath://android.widget.EditText[@resource-id="com.nutrisense.alpha:id/expiry_date_edit_text"]`); }
    get cvc() { return World.driver.$(`xpath://android.widget.EditText[@resource-id="com.nutrisense.alpha:id/cvc_edit_text"]`); }
    get shippingAddressInput() { return World.driver.$(`xpath://android.view.ViewGroup[@content-desc="Street"]/android.view.ViewGroup/android.widget.EditText`); }
    get shippingAddressSelect() { return World.driver.$(`xpath://android.widget.TextView[@text="53 Fox Hedge Road, Saddle River, NJ, USA"]`); }
    get phoneNumber() { return World.driver.$(`xpath://android.widget.EditText[@text="Phone Number"]`); }

    async addPaymentDetails() {
        await this.addPaymentBtn.click();
        await this.cardNumber.setValue('4242424242424242');
        await this.cardExpiry.setValue('03/30');
        await this.cvc.setValue('123');
        await(await this.getElementByText('Add Card')).click();
    }
    async addShippingAddress(address) { 
        await this.addShippingAddressBtn.click();
        await this.shippingAddressInput.click();
        await this.shippingAddressInput.setValue('53 Fox Hedge Road'); 
        await this.shippingAddressSelect.click(); 
        await this.andScrollToElementUsingUiScrollable('text', 'Save');
     // await this.phoneNumber.setValue('9156587562');
        await(await this.getElementByText('Save')).click();
    }

    async addShippingAddressForByos(address) {
        await this.addShippingAddressBtn.click();
        await this.shippingAddressInput.click();
        await this.shippingAddressInput.setValue('53 Fox Hedge Road'); 
        await this.shippingAddressSelect.click(); 
        await this.andScrollToElementUsingUiScrollable('text', 'Save');
        await this.phoneNumber.setValue('9156587562');
        await(await this.getElementByText('Save')).click();
    }
}

module.exports = new CheckoutPage();
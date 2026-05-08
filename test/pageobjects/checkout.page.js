import { Page } from './page.js';
import overviewPage from './overview.page.js';

class CheckoutPage extends Page {

    get firstNameInput () {
        return $('[data-test="firstName"]')
    }

    get lastNameInput () {
        return $('[data-test="lastName"]')
    }

    get postalCodeInput () {
        return $('[data-test="postalCode"]')
    }

    get continueInput () {
        return $('[data-test="continue"]')
    }

    async fillInCheckoutInformation(firstName, lastName, postalCode) {
        await this.firstNameInput.setValue(firstName)
        await this.lastNameInput.setValue(lastName)
        await this.postalCodeInput.setValue(postalCode)
    }

    async clickContinue() {
        await this.continueInput.click()
    }
}

export default new CheckoutPage()
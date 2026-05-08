import { Page } from './page.js';
import inventoryPage from './inventory.page.js';

class CheckoutCompletePage extends Page {

    get completeHeader () {
        return $('[data-test="complete-header"]')
    }

    get backHomeButton () {
        return $('[data-test="back-to-products"]')
    }

    async clickBackHomeButton() {
        await this.backHomeButton.click()
    }
}

export default new CheckoutCompletePage()
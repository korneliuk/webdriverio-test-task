import { $ } from '@wdio/globals'
import { Page } from './page.js';
import { InventoryPage } from './inventory.page.js';

export class CheckoutCompletePage extends Page {

    get completeHeader () {
        return $('[data-test="complete-header"]')
    }

    get backHomeButton () {
        return $('[data-test="back-to-products"]')
    }

    async clickBackHomeButton() {
        await this.backHomeButton.click()
        return new InventoryPage()
    }
}
import { $ } from '@wdio/globals'
import { Page } from './page.js';
import { InventoryList } from '../components/inventoryList.js';
import { CheckoutCompletePage } from './checkoutComplete.page.js';

export class OverviewPage extends Page {

    get inventoryList() {
        return new InventoryList($('[data-test="cart-list"]'))
    }

    get subtotalLabel () {
        return $('[data-test="subtotal-label"]')
    }

    get finishButton () {
        return $('[data-test="finish"]')
    }

    async clickFinish() {
        await this.finishButton.click()
        return new CheckoutCompletePage()
    }
}
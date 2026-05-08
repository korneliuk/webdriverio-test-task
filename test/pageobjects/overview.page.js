import { Page } from './page.js';
import { InventoryList } from '../components/inventoryList.js';
import checkoutCompletePage from './checkoutComplete.page.js';

class OverviewPage extends Page {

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
    }

    async getSubtotal() {
        return this.subtotalLabel.getText()
    }
}

export default new OverviewPage()
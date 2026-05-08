import { Page } from './page.js';
import { InventoryList } from '../components/inventoryList.js';
import checkoutPage from './checkout.page.js';

class CartPage extends Page {

    get inventoryList () {
        return new InventoryList($('[data-test="cart-list"]'))
    }

    get checkoutButton () {
        return $('[data-test="checkout"]')
    }

    get cartIsEmptyLabel () {
        return $('//*[text()="Cart is empty"]')
    }

    get removeItemButton () {
        return $('//button[text()="Remove"]')
    }

    async checkout() {
        await this.checkoutButton.click()
    }

    async clickRemoveItem() {
        await this.removeItemButton.click()
    }
}

export default new CartPage()
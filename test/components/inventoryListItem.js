import { $ } from '@wdio/globals'
import { Component } from "./component"

export class InventoryListItem extends Component {

    get name() {
        return this.root.$('[data-test="inventory-item-name"]')
    }

    get price() {
        return this.root.$('[data-test="inventory-item-price"]')
    }

    constructor(root) {
        super(root)
    }

    get addToCartButton() {
        return this.root.$('[data-test^="add-to-cart"]')
    }

    async addToCart() {
        await this.addToCartButton.waitForClickable()
        await this.addToCartButton.click()
    }

    async getName() {
        return await this.name.getText()
    }

    async getPrice() {
        const text = await this.price.getText()
        return Number(text.replace('$', ''))
    }
}
import { $ } from '@wdio/globals'
import { Component } from "./component"
import { InventoryListItem } from './inventoryListItem'

export class InventoryList extends Component {

    get inventoryItems() {
        return this.root.$$('div[data-test="inventory-item"]')
    }

    async getFirstItem() {
        const items = await this.inventoryItems
        return new InventoryListItem(items[0])
    }

    async getProductNames() {
        let names = []
        for (const item of await this.inventoryItems) {
            const listItem = new InventoryListItem(item)
            names.push(await listItem.getName())
        }
        return names
    }

    async getProductPrices() {
        let prices = []
        for (const item of await this.inventoryItems) {
            const listItem = new InventoryListItem(item)
            prices.push(await listItem.getPrice())
        }
        return prices
    }
}
import { $ } from '@wdio/globals'
import { Page } from './page.js';
import { PrimaryHeader } from '../components/primaryHeader.js'
import { InventoryList } from '../components/inventoryList.js';
import { SortingOption } from '../enums/sortingOption.js';

export class InventoryPage extends Page {

    get primaryHeader() {
        return new PrimaryHeader()
    }

    get inventoryList() {
        return new InventoryList($('[data-test="inventory-list"]'))
    }

    get productSort() {
        return $('[data-test="product-sort-container"]')
    }

    async choseSortingOption(option) {
        await $(`//option[text()="${option}"]`).click()
    }

    async clickOnSocialNetworkLink(network) {
        const socialNetwork = $(`[data-test="social-${network}"]`)
        await socialNetwork.scrollIntoView()
        await socialNetwork.click()
    }

    open() {
        return super.open('inventory.html')
    }
}
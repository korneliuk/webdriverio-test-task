import { $ } from '@wdio/globals'
import { Component } from "./component"
import { SidebarMenu } from "./sidebarMenu"
import { CartPage } from '../pageobjects/cart.page'

export class PrimaryHeader extends Component {

    get burgerMenuButton () {
        return this.root.$('[id="react-burger-menu-btn"]')
    }

    get sidebarLinks () {
        return this.root.$$('[data-test$="sidebar-link"]')
    }

    get shoppingCartLink () {
        return $('a[data-test="shopping-cart-link"]')
    }

    get shoppingCartBadge () {
        return this.shoppingCartLink.$('[data-test="shopping-cart-badge"]')
    }

    constructor () {
        super($('[data-test="primary-header"]'))
    }

    async openSidebarMenu () {
        await this.burgerMenuButton.click()
        return new SidebarMenu()
    }

    async openShoppingCart () {
        await this.shoppingCartLink.click()
        return new CartPage()
    }
}
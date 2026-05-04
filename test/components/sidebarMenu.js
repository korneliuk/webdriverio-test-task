import { $ } from '@wdio/globals'
import { Component } from "./component";
import { BurgerMenuItem } from "../enums/burgerMenuItem";
import { LoginPage } from "../pageobjects/login.page.js";
import { InventoryPage } from "../pageobjects/inventory.page.js";

export class SidebarMenu extends Component {

    constructor() {
        super($('[class="bm-menu-wrap"]'))
    }

    async clickOn(item) {
        await this.root.$(`[data-test="${item}"]`).click()

        switch (item) {
            case BurgerMenuItem.ALL_ITEMS:
                return new InventoryPage();
            case BurgerMenuItem.ABOUT:
                // Implementation for About
                break;
            case BurgerMenuItem.LOGOUT:
                return new LoginPage()
            case BurgerMenuItem.RESET_APP_STATE:
                // Implementation for Reset App State
                break;
        }
    }
}
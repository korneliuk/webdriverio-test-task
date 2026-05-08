import { Component } from "./component";
import { BurgerMenuItem } from "../enums/burgerMenuItem";
import loginPage from '../pageobjects/login.page.js';
import inventoryPage from '../pageobjects/inventory.page.js';

export class SidebarMenu extends Component {

    constructor() {
        super($('[class="bm-menu-wrap"]'))
    }

    async clickOn(item) {
        await this.root.$(`[data-test="${item}"]`).click()
    }
}
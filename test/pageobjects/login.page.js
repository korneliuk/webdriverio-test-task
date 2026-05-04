import { $ } from '@wdio/globals'
import { Page } from './page.js';
import { InventoryPage } from './inventory.page.js'

export class LoginPage extends Page {

    get usernameInput () {
        return $('#user-name')
    }

    get passwordInput () {
        return $('#password')
    }

    get loginButton () {
        return $('#login-button')
    }

    get errorIcons () {
        return $$('svg[data-icon="times-circle"]')
    }

    get errorMessage () {
        return $('[data-test="error"]')
    }

    async login (username, password) {
        await this.usernameInput.setValue(username)
        await this.passwordInput.setValue(password)
        await this.loginButton.click()
        return new InventoryPage()
    }
}
import { Page } from './page.js';
import inventoryPage from './inventory.page.js';

class LoginPage extends Page {

    get usernameInput() {
        return $('#user-name')
    }

    get passwordInput() {
        return $('#password')
    }

    get loginButton() {
        return $('#login-button')
    }

    get errorIcons() {
        return $$('svg[data-icon="times-circle"]')
    }

    get errorMessage() {
        return $('[data-test="error"]')
    }

    async login(username, password) {
        await this.usernameInput.setValue(username)
        await this.passwordInput.setValue(password)
        await this.loginButton.click()
    }

    async getUsername() {
        return this.usernameInput.getValue()
    }

    async getPassword() {
        return this.passwordInput.getValue()
    }

    async getErrorMessage() {
        return this.errorMessage.getText()
    }
}

export default new LoginPage()
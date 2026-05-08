import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'

describe('Login functionality', () => {

    it('should login with valid credentials', async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')

        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'))
        await expect(inventoryPage.primaryHeader.shoppingCartLink).toBeDisplayed()
        expect(await inventoryPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
    })

    it('should not login with not valid credentials', async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'invalid_password')

        await expect(loginPage.errorIcons).toBeElementsArrayOfSize(2)
        await expect(await loginPage.getErrorMessage()).toContain('Epic sadface: Username and password do not match any user in this service')
    })

    it('should not login with locked out user', async () => {
        await loginPage.open()
        await loginPage.login('locked_out_user', 'secret_sauce')

        await expect(loginPage.errorIcons).toBeElementsArrayOfSize(2)
        await expect(await loginPage.getErrorMessage()).toContain('Epic sadface: Sorry, this user has been locked out.')
    })
})
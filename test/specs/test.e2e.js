import { browser, expect } from '@wdio/globals'
import { LoginPage } from '../pageobjects/login.page.js'
import { BurgerMenuItem } from '../enums/burgerMenuItem.js'
import { SortingOption } from '../enums/sortingOption.js'
import { sortAlphabeticallyDESC, sortAlphabeticallyASC, sortByPriceASC, sortByPriceDESC } from '../utils/array.util.js'

describe('Login functionality', () => {

    it('should login with valid credentials', async () => {
        const loginPage = new LoginPage()
        await loginPage.open()
        const inventoryPage = await loginPage.login('standard_user', 'secret_sauce')

        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'))
        await expect(inventoryPage.primaryHeader.shoppingCartLink).toBeDisplayed()
        expect(await inventoryPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
    })

    it('should not login with not valid credentials', async () => {
        const loginPage = new LoginPage()
        await loginPage.open()
        await loginPage.login('standard_user', 'invalid_password')

        await expect(loginPage.errorIcons).toBeElementsArrayOfSize(2)
        await expect(await loginPage.errorMessage.getText()).toContain('Epic sadface: Username and password do not match any user in this service')
    })

    it('should not login with locked out user', async () => {
        const loginPage = new LoginPage()
        await loginPage.open()
        await loginPage.login('locked_out_user', 'secret_sauce')

        await expect(loginPage.errorIcons).toBeElementsArrayOfSize(2)
        await expect(await loginPage.errorMessage.getText()).toContain('Epic sadface: Sorry, this user has been locked out.')
    })
})

describe('E2E Tests', () => {

    let loginPage
    let inventoryPage

    beforeEach(async () => {
        loginPage = new LoginPage()
        await loginPage.open()
        inventoryPage = await loginPage.login('standard_user', 'secret_sauce')
    })

    it('should logout successfully', async () => {
        const sidebarMenu = await inventoryPage.primaryHeader.openSidebarMenu()
        await sidebarMenu.clickOn(BurgerMenuItem.LOGOUT)

        await expect(browser).toHaveUrl(expect.stringContaining('saucedemo.com'))
        expect(await loginPage.usernameInput.getValue()).toBe('')
        expect(await loginPage.passwordInput.getValue()).toBe('')
    })

    it('should save the card state after logout', async () => {
        await (await inventoryPage.inventoryList.getFirstItem()).addToCart()
        expect(await inventoryPage.primaryHeader.shoppingCartBadge.getText()).toBe('1')

        const sidebarMenu = await inventoryPage.primaryHeader.openSidebarMenu()
        await sidebarMenu.clickOn(BurgerMenuItem.LOGOUT)

        await expect(browser).toHaveUrl(expect.stringContaining('saucedemo.com'))
        expect(await loginPage.usernameInput.getValue()).toBe('')
        expect(await loginPage.passwordInput.getValue()).toBe('')

        await loginPage.login('standard_user', 'secret_sauce')
        const cartPage = await inventoryPage.primaryHeader.openShoppingCart()

        expect(await cartPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
        await cartPage.removeItemButton.click()
    })

    it('checkout process should work correctly', async () => {
        const firstItem = await inventoryPage.inventoryList.getFirstItem()
        const firstItemName = await firstItem.getName()
        const firstItemPrice = await firstItem.getPrice()
        await firstItem.addToCart()
        expect(await inventoryPage.primaryHeader.shoppingCartBadge.getText()).toBe('1')

        const cartPage = await inventoryPage.primaryHeader.openShoppingCart()
        const firstCartItem = await cartPage.inventoryList.getFirstItem()

        expect(await firstCartItem.getName()).toBe(firstItemName)
        expect(await firstCartItem.getPrice()).toBe(firstItemPrice)

        const checkoutPage = await cartPage.checkout()
        await checkoutPage.fillInCheckoutInformation('John', 'Doe', '12345')
        const overviewPage = await checkoutPage.clickContinue()

        const overviewFirstItem = await overviewPage.inventoryList.getFirstItem()
        expect(await overviewFirstItem.getName()).toBe(firstItemName)
        expect(await overviewFirstItem.getPrice()).toBe(firstItemPrice)
        expect(await overviewPage.subtotalLabel.getText()).toContain(String(firstItemPrice))

        const checkoutCompletePage = await overviewPage.clickFinish()
        await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!')
        await checkoutCompletePage.clickBackHomeButton()

        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'))
        expect(await inventoryPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
        expect(await inventoryPage.primaryHeader.shoppingCartBadge.isExisting()).toBe(false)
    })

    it('should not checkout without products', async () => {
        const cartPage = await inventoryPage.primaryHeader.openShoppingCart()
        await expect(await cartPage.inventoryList.inventoryItems.length).toBe(0)
        expect(await cartPage.cartIsEmptyLabel.isExisting()).toBe(false)
    })
})
import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import cartPage from '../pageobjects/cart.page.js'
import checkoutPage from '../pageobjects/checkout.page.js'
import overviewPage from '../pageobjects/overview.page.js'
import checkoutCompletePage from '../pageobjects/checkoutComplete.page.js'
import { BurgerMenuItem } from '../enums/burgerMenuItem.js'
import { SortingOption } from '../enums/sortingOption.js'
import { sortAlphabeticallyDESC, sortAlphabeticallyASC, sortByPriceASC, sortByPriceDESC } from '../utils/array.util.js'
import { generateCheckoutUser } from '../factories/checkout.data.js'

describe('E2E Tests', () => {

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('should logout successfully', async () => {
        const sidebarMenu = await inventoryPage.primaryHeader.openSidebarMenu()
        await sidebarMenu.clickOn(BurgerMenuItem.LOGOUT)

        await expect(browser).toHaveUrl(expect.stringContaining('saucedemo.com'))
        expect(await loginPage.getUsername()).toBe('')
        expect(await loginPage.getPassword()).toBe('')
    })

    it('should save the card state after logout', async () => {
        await (await inventoryPage.inventoryList.getFirstItem()).addToCart()
        expect(await inventoryPage.primaryHeader.getShoppingCartBadgeCount()).toBe('1')

        const sidebarMenu = await inventoryPage.primaryHeader.openSidebarMenu()
        await sidebarMenu.clickOn(BurgerMenuItem.LOGOUT)

        await expect(browser).toHaveUrl(expect.stringContaining('saucedemo.com'))
        expect(await loginPage.getUsername()).toBe('')
        expect(await loginPage.getPassword()).toBe('')

        await loginPage.login('standard_user', 'secret_sauce')
        await inventoryPage.primaryHeader.openShoppingCart()

        expect(await cartPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
        await cartPage.clickRemoveItem()
    })

    it('checkout process should work correctly', async () => {
        const firstItem = await inventoryPage.inventoryList.getFirstItem()
        const firstItemName = await firstItem.getName()
        const firstItemPrice = await firstItem.getPrice()
        await firstItem.addToCart()
        expect(await inventoryPage.primaryHeader.getShoppingCartBadgeCount()).toBe('1')

        await inventoryPage.primaryHeader.openShoppingCart()
        const firstCartItem = await cartPage.inventoryList.getFirstItem()

        expect(await firstCartItem.getName()).toBe(firstItemName)
        expect(await firstCartItem.getPrice()).toBe(firstItemPrice)

        await cartPage.checkout()

        const checkoutUser = generateCheckoutUser()
        await checkoutPage.fillInCheckoutInformation(checkoutUser.firstName, checkoutUser.lastName, checkoutUser.postalCode)
        await checkoutPage.clickContinue()

        const overviewFirstItem = await overviewPage.inventoryList.getFirstItem()
        expect(await overviewFirstItem.getName()).toBe(firstItemName)
        expect(await overviewFirstItem.getPrice()).toBe(firstItemPrice)
        expect(await overviewPage.getSubtotal()).toContain(String(firstItemPrice))

        await overviewPage.clickFinish()
        await expect(checkoutCompletePage.completeHeader).toHaveText('Thank you for your order!')
        await checkoutCompletePage.clickBackHomeButton()

        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'))
        expect(await inventoryPage.inventoryList.inventoryItems.length).toBeGreaterThan(0)
        expect(await inventoryPage.primaryHeader.shoppingCartBadge.isExisting()).toBe(false)
    })

    it('should not checkout without products', async () => {
        await inventoryPage.primaryHeader.openShoppingCart()
        await expect(await cartPage.inventoryList.inventoryItems.length).toBe(0)
        expect(await cartPage.cartIsEmptyLabel.isDisplayed()).toBe(true)
    })
})
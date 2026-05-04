import { browser, expect } from '@wdio/globals'
import { LoginPage } from '../pageobjects/login.page.js'
import { InventoryPage } from '../pageobjects/inventory.page.js'
import { SortingOption } from '../enums/sortingOption.js'
import { sortAlphabeticallyDESC, sortAlphabeticallyASC, sortByPriceASC, sortByPriceDESC } from '../utils/array.util.js'

describe('Sorting', () => {

    let inventoryPage

    const dataProvider = [
        {
            name: 'price (low to high)',
            option: SortingOption.PRICE_LOW_TO_HIGH,
            getter: page => page.inventoryList.getProductPrices(),
            sorter: sortByPriceASC
        },
        {
            name: 'price (high to low)',
            option: SortingOption.PRICE_HIGH_TO_LOW,
            getter: page => page.inventoryList.getProductPrices(),
            sorter: sortByPriceDESC
        },
        {
            name: 'name (A to Z)',
            option: SortingOption.NAME_A_TO_Z,
            getter: page => page.inventoryList.getProductNames(),
            sorter: sortAlphabeticallyASC
        },
        {
            name: 'name (Z to A)',
            option: SortingOption.NAME_Z_TO_A,
            getter: page => page.inventoryList.getProductNames(),
            sorter: sortAlphabeticallyDESC
        }
    ]

    dataProvider.forEach(({ name, option, getter, sorter }) => {
        beforeEach(async () => {
            const loginPage = new LoginPage()
            await loginPage.open()
            inventoryPage = await loginPage.login('standard_user', 'secret_sauce')
        })

        it(`should be sorted by ${name}`, async () => {
            const values = await getter(inventoryPage)
            const expected = sorter(values)

            await inventoryPage.choseSortingOption(option)

            const actual = await getter(inventoryPage)
            expect(actual).toEqual(expected)
        })
    })
})
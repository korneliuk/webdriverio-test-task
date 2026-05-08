import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import { SortingOption } from '../enums/sortingOption.js'
import { sortAlphabeticallyDESC, sortAlphabeticallyASC, sortByPriceASC, sortByPriceDESC } from '../utils/array.util.js'

describe('Sorting', () => {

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

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('should sort products correctly', async () => {
        for (const { name, option, getter, sorter } of dataProvider) {
            const values = await getter(inventoryPage)
            const expected = sorter(values)

            await inventoryPage.choseSortingOption(option)

            const actual = await getter(inventoryPage)
            expect(actual).toEqual(expected)
        }
    })
})
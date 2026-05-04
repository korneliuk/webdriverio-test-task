import { browser, expect } from '@wdio/globals'
import { LoginPage } from '../pageobjects/login.page.js'
import { InventoryPage } from '../pageobjects/inventory.page.js'
import { SocialNetworkLink } from '../enums/socialNetworkLink.js'

describe('Social Networks Links', () => {

    let inventoryPage

    const dataProvider = [
        {
            link: SocialNetworkLink.TWITTER,
            url: 'https://x.com/saucelabs',
        },
        {
            link: SocialNetworkLink.FACEBOOK,
            url: 'https://www.facebook.com/saucelabs',
        },
        {
            link: SocialNetworkLink.LINKEDIN,
            url: 'https://www.linkedin.com/company/sauce-labs/',
        }
    ]

    dataProvider.forEach(({ link, url }) => {
        beforeEach(async () => {
            const loginPage = new LoginPage()
            await loginPage.open()
            inventoryPage = await loginPage.login('standard_user', 'secret_sauce')
        })

        it(`should navigate to ${link} when clicked`, async () => {
            await inventoryPage.clickOnSocialNetworkLink(link)
            await browser.switchWindow(url)
            
            await expect(browser).toHaveUrl(url)
            await expect(browser).toHaveTitle(expect.stringContaining('Sauce Labs'))
        })
    })
})
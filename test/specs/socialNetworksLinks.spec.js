import loginPage from '../pageobjects/login.page.js'
import inventoryPage from '../pageobjects/inventory.page.js'
import { SocialNetworkLink } from '../enums/socialNetworkLink.js'

describe('Social Networks Links', () => {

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

    beforeEach(async () => {
        await loginPage.open()
        await loginPage.login('standard_user', 'secret_sauce')
    })

    it('should navigate to social network links correctly', async () => {
        for (const { link, url } of dataProvider) {
            await inventoryPage.clickOnSocialNetworkLink(link)
            await browser.switchWindow(url)

            await expect(browser).toHaveUrl(url)
            await expect(browser).toHaveTitle(expect.stringContaining('Sauce Labs'))
            await browser.closeWindow()
            await browser.switchWindow('Swag Labs')
        }
    })
})
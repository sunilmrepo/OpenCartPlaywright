import { test, expect } from '../../src/fixtures/PageManagerFixture';
import { TestConfig } from '../../test.config';

test('Verify user is able login and logout from the app @web @sanity @regression', async ({ pageManager }) => {
    expect.soft(pageManager.getHomePage().getHomePageURL()).toBe(TestConfig.appURL);
    await pageManager.getHomePage().clickOnMyAccountTab();
    await pageManager.getHomePage().clickOnLoginButton();
    expect.soft(pageManager.getLoginPage().getLoginPageURL()).toBe(`${TestConfig.appURL}?route=account/login`);
    expect.soft(await pageManager.getLoginPage().getLoginPageTitle()).toBe('Account Login');
    await pageManager.getLoginPage().loginToApp(TestConfig.email, TestConfig.password);
    expect.soft(await pageManager.getDashboardPage().getDashboardPageTitle()).toBe('My Account');
    await pageManager.getDashboardPage().clickOnMyAccount();
    await pageManager.getDashboardPage().clickOnLogoutButton();
});

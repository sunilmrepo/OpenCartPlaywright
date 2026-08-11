import { test, expect } from '../../src/fixtures/PageManagerFixture';
import { TestConfig } from '../../test.config';
import { registrationDetails } from '../../testData/RegistrationDetails';

test('Verify user is able to register successfully @web @sanity @regression', async ({ pageManager }) => {
    expect.soft(pageManager.getHomePage().getHomePageURL()).toBe(TestConfig.appURL);
    await pageManager.getHomePage().clickOnMyAccountTab();
    await pageManager.getHomePage().clickOnRegisterButton();
    expect.soft(await pageManager.getRegistrationPage().getRegistrationPageTitle()).toBe('Register Account');
    await pageManager.getRegistrationPage().fillRegistrationForm(registrationDetails, 'yes');
    expect.soft(pageManager.getRegistrationPage().getRegistrationConfirmationURL()).toBe('https://naveenautomationlabs.com/opencart/index.php?route=account/success');
    expect(await pageManager.getRegistrationPage().getRegistrationConfirmationMessage()).toBe('Your Account Has Been Created!');
});
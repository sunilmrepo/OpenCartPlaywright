import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

    private readonly myAccountLink: Locator = this.page.getByRole('link', { name: 'My Account' });
    private readonly registerButton: Locator = this.page.getByRole('link', { name: 'Register' });
    private readonly loginButton: Locator = this.page.getByRole('link', { name: 'Login' });
    private readonly searchBox: Locator = this.page.getByPlaceholder('Search');
    private readonly searchButton: Locator = this.page.locator('div#search button');

    getHomePageURL() {
        return this.page.url();
    }

    async clickOnMyAccountTab(): Promise<void> {
        await this.myAccountLink.first().click();
    }

    async clickOnRegisterButton(): Promise<void> {
        await this.registerButton.click();
    }

    async clickOnLoginButton(): Promise<void> {
        await this.loginButton.click();
    }

    async enterSearchProduct(product: string): Promise<void> {
        await this.searchBox.fill(product);
    }

    async clickOnSearchButton(): Promise<void> {
        await this.searchButton.click();
    }
}
import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { th } from "@faker-js/faker";

export class LoginPage extends BasePage{

    private readonly emailInput: Locator = this.page.locator('input#input-email');
    private readonly password: Locator = this.page.locator('input#input-password');
    private readonly loginButton: Locator = this.page.locator("input[value='Login']");

    getLoginPageURL():string{
        return this.page.url();
    }

    async getLoginPageTitle(): Promise<string>{
        return await this.page.title();
    }
    
    async loginToApp(email:string, password:string): Promise<void> {
        await this.emailInput.fill(email);
        await this.password.fill(password);
        await this.loginButton.click();   
    }
}
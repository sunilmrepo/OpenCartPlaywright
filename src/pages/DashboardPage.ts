import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage{

    private readonly logoutButton = this.page.getByRole('link', {name: 'Logout'});
    private readonly myAccountTab = this.page.locator('[title="My Account"]');

    async getDashboardPageTitle(): Promise<string>{
        return await this.page.title();
    }

    async clickOnMyAccount():Promise<void>{
        await this.myAccountTab.click();
    }

    async clickOnLogoutButton():Promise<void>{
        await this.logoutButton.first().click();
    }
}
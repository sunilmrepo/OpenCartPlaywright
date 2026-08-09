import { HomePage } from './HomePage';
import { RegistrationPage } from './RegistrationPage';
import { Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';

export class PageManager {

    private readonly page: Page;
    private homePage: HomePage | undefined;
    private registrationPage: RegistrationPage | undefined;
    private loginPage: LoginPage | undefined;
    private dashboardPage: DashboardPage | undefined;

    constructor(page: Page){
        this.page = page;
    }

    getHomePage(): HomePage{
        if(!this.homePage)
           return this.homePage = new HomePage(this.page);
        else
            return this.homePage;
    }

    getRegistrationPage(){
        if(!this.registrationPage)
            return this.registrationPage = new RegistrationPage(this.page);
        else
            return this.registrationPage;
    }

    getLoginPage(){
        if(!this.loginPage)
            return this.loginPage = new LoginPage(this.page);
        else
            return this.loginPage;
    }

    getDashboardPage(){
        if(!this.dashboardPage)
            return this.dashboardPage = new DashboardPage(this.page);
        else
            return this.dashboardPage;
    }
}
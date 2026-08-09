import { th } from '@faker-js/faker';
import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import {RegistrationDetails} from '../../testData/RegistrationDetails';

export class RegistrationPage extends BasePage {

    private readonly firstNameInput: Locator = this.page.getByPlaceholder('First Name');
    private readonly lastNameInput: Locator = this.page.getByPlaceholder('Last Name');
    private readonly emailInput: Locator = this.page.getByPlaceholder('E-Mail');
    private readonly telephoneInput: Locator = this.page.getByPlaceholder('Telephone');
    private readonly passwordInput: Locator = this.page.getByPlaceholder('Password');
    private readonly confirmPasswordInput: Locator = this.page.getByPlaceholder('Password Confirm');
    private readonly newsLetterSubscribeRadioInput: Locator = this.page.locator('label.radio-inline');
    private readonly acceptPolicyCheckBox: Locator = this.page.locator("input[type='checkbox']");
    private readonly continueButton: Locator = this.page.locator('input[value="Continue"]');
    private readonly registrationConfirmMessage: Locator = this.page.locator("div#content h1");

    async getRegistrationPageTitle(): Promise<string> {
        return await this.page.title();
    }

    getRegistrationConfirmationURL(): string {
        return this.page.url();
    }

    async fillRegistrationForm(data:RegistrationDetails, option: string): Promise<void> {
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.emailInput.fill(data.email);
        await this.telephoneInput.fill(data.phone);
        await this.passwordInput.first().fill(data.password);
        await this.confirmPasswordInput.fill(data.password);
        await this.selectNewsLetterSubscription(option);
        await this.acceptPolicyCheckBox.check();
        await this.continueButton.click();
    }

    async selectNewsLetterSubscription(option: string): Promise<void> {
        if (option.toLowerCase() === 'yes') {
            await this.newsLetterSubscribeRadioInput.nth(0).check();
        } else {
            await this.newsLetterSubscribeRadioInput.nth(1).check();
        }
    }

    async getRegistrationConfirmationMessage(): Promise<string> {
        return await this.registrationConfirmMessage.innerText();
    }
}
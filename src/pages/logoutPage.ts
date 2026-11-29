import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';

export class LogOutPage extends BasePage {

readonly logoutButton : Locator;

    constructor(page: Page) {
        super(page);
        this.logoutButton =  page.locator('a[href="/logout"]');
        
    }

    async clickLogoutButton() : Promise<void> {
        await this.logoutButton.click()
    }
  






}
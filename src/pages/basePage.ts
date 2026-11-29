import { Page } from "@playwright/test";
export class BasePage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    //une methode pour accepter la page/pop up cookies si elle et présente
    async acceptCookies(): Promise<void> {
        try {
            await this.page.locator('button[aria-label="Autoriser"]').click({ timeout: 2000 });
        }
        catch {
            console.log("Pop Up Absente");
        }
    }
}
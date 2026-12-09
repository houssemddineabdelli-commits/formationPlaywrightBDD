import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';

export class LoginPage extends BasePage {

    //declarer les locators(elements web)
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly LoginButton: Locator;
    readonly loggedInText: Locator;
    readonly errorMessage: Locator

    constructor(page: Page) {
        super(page);
        this.emailInput = page.locator('[data-qa="login-email"]');
        this.passwordInput = page.locator('[data-qa="login-password"]');
        this.LoginButton = page.locator('[data-qa="login-button"]');
        this.loggedInText = page.locator('li').filter({ hasText: 'Logged in as' });
        this.errorMessage = page.locator('form[action="/login"] p');

    }

    //définition de méthodes
    async navigate(): Promise<void> {
        await this.page.goto(`${process.env.BASE_URL}/login`, { waitUntil: "domcontentloaded" });
        await this.acceptCookies();
        await expect(this.emailInput).toBeVisible();
    }

    async fillEMail(): Promise<void> {
        await this.emailInput.fill(process.env.TEST_USER_EMAIL || "");
    }

    async fillPassword(): Promise<void> {
        await this.passwordInput.fill(process.env.TEST_USER_PASSWORD || "");
    }

    async fillEmailInvalide(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    async fillPasswordInvalide(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLoginButton(): Promise<void> {
        await this.LoginButton.click();
    }

    async getLoggedIn(): Promise<string> {
        const email = process.env.TEST_USER_EMAIL ?? "";
        const pwd = process.env.TEST_USER_PASSWORD ?? "";
        console.log("Email length =", email.length, "| quotes =", /^["']|["']$/.test(email), "| spaces =", email !== email.trim(), "| has @ =", email.includes("@"));
        console.log("Password length =", pwd.length, "| quotes =", /^["']|["']$/.test(pwd), "| spaces =", pwd !== pwd.trim());

        console.log("Email set =", !!process.env.TEST_USER_EMAIL);
        console.log("Password set =", !!process.env.TEST_USER_PASSWORD);
        console.log("Current URL =", this.page.url());
        console.log("Error message =", await this.errorMessage.textContent().catch(() => "none"));
        const textObtenu = await this.loggedInText.textContent() ?? '';
        return textObtenu.trim();
    }

    async getValidationMessage(): Promise<string> {
        return await this.emailInput.evaluate(el => {
            return (el as HTMLInputElement).validationMessage
        });
    }
} 
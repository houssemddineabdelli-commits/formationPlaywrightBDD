import { Locator, Page } from "@playwright/test";

// Données attendues pour remplir le formulaire après l'étape Signup.
export interface RegisterFormData {
    title: "Mr." | "Mrs.";
    password: string;
    day: string;
    month: string;
    year: string;
    newsletter: boolean;
    offers: boolean;
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    address2: string;
    country: string;
    state: string;
    city: string;
    zipcode: string;
    mobileNumber: string;
}

export class RegisterPage {
    private readonly page: Page;
    readonly newUserSignupHeading: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly signupButton: Locator;
    readonly signupErrorMessage: Locator;
    readonly cookiePopupButton: Locator;
    readonly accountInfoHeading: Locator;
    readonly mrRadio: Locator;
    readonly mrsRadio: Locator;
    readonly accountNameInput: Locator;
    readonly accountEmailInput: Locator;
    readonly passwordInput: Locator;
    readonly daySelect: Locator;
    readonly monthSelect: Locator;
    readonly yearSelect: Locator;
    readonly newsletterCheckbox: Locator;
    readonly offersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressInput: Locator;
    readonly address2Input: Locator;
    readonly countrySelect: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipcodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Champs de la section « New User Signup » sur /login.
        this.newUserSignupHeading = page.getByRole("heading", { name: "New User Signup!" });
        this.nameInput = page.locator('[data-qa="signup-name"]');
        this.emailInput = page.locator('[data-qa="signup-email"]');
        this.signupButton = page.locator('[data-qa="signup-button"]');
        this.signupErrorMessage = page.locator('form[action="/signup"] p');
        this.cookiePopupButton = page.locator('button[aria-label="Autoriser"]');

        // Champs du formulaire de création de compte sur /signup.
        this.accountInfoHeading = page.getByRole("heading", { name: "Enter Account Information" });
        this.mrRadio = page.getByRole("radio", { name: "Mr." });
        this.mrsRadio = page.getByRole("radio", { name: "Mrs." });
        this.accountNameInput = page.locator('[data-qa="name"]');
        this.accountEmailInput = page.locator('[data-qa="email"]');
        this.passwordInput = page.locator('[data-qa="password"]');
        this.daySelect = page.locator('[data-qa="days"]');
        this.monthSelect = page.locator('[data-qa="months"]');
        this.yearSelect = page.locator('[data-qa="years"]');
        this.newsletterCheckbox = page.locator('input[name="newsletter"]');
        this.offersCheckbox = page.locator('input[name="optin"]');
        this.firstNameInput = page.locator('[data-qa="first_name"]');
        this.lastNameInput = page.locator('[data-qa="last_name"]');
        this.companyInput = page.locator('[data-qa="company"]');
        this.addressInput = page.locator('[data-qa="address"]');
        this.address2Input = page.locator('[data-qa="address2"]');
        this.countrySelect = page.locator('[data-qa="country"]');
        this.stateInput = page.locator('[data-qa="state"]');
        this.cityInput = page.locator('[data-qa="city"]');
        this.zipcodeInput = page.locator('[data-qa="zipcode"]');
        this.mobileNumberInput = page.locator('[data-qa="mobile_number"]');
        this.createAccountButton = page.locator('[data-qa="create-account"]');
    }

    // Ouvre la page de connexion et accède à la section d'inscription.
    async navigate(): Promise<void> {
        await this.page.goto("https://automationexercise.com/login");
        await this.acceptCookiePopup();
        await this.newUserSignupHeading.click();
    }

    async fillName(name: string): Promise<void> {
        await this.nameInput.fill(name);
    }

    async fillEmail(email: string): Promise<void> {
        await this.emailInput.fill(email);
    }

    // Récupère le message natif affiché par le navigateur pour un email invalide.
    async getSignupEmailValidationMessage(): Promise<string> {
        return await this.emailInput.evaluate((element) => (element as HTMLInputElement).validationMessage);
    }

    async clickSignup(): Promise<void> {
        await this.signupButton.click();
    }

    // Remplit les informations du compte et de l'adresse sans soumettre le formulaire.
    async fillAccountForm(data: RegisterFormData): Promise<void> {
        await (data.title === "Mr." ? this.mrRadio : this.mrsRadio).check();
        await this.passwordInput.fill(data.password);
        await this.daySelect.selectOption({ label: data.day });
        await this.monthSelect.selectOption({ label: data.month });
        await this.yearSelect.selectOption({ label: data.year });
        await this.newsletterCheckbox.setChecked(data.newsletter);
        await this.offersCheckbox.setChecked(data.offers);
        await this.firstNameInput.fill(data.firstName);
        await this.lastNameInput.fill(data.lastName);
        await this.companyInput.fill(data.company);
        await this.addressInput.fill(data.address);
        await this.address2Input.fill(data.address2);
        await this.countrySelect.selectOption({ label: data.country });
        await this.stateInput.fill(data.state);
        await this.cityInput.fill(data.city);
        await this.zipcodeInput.fill(data.zipcode);
        await this.mobileNumberInput.fill(data.mobileNumber);
    }

    // Soumet le formulaire final lorsque le scénario doit créer un compte.
    async clickCreateAccount(): Promise<void> {
        await this.createAccountButton.click();
    }

    // Accepte la fenêtre de cookies si elle est affichée.
    async acceptCookiePopup(): Promise<void> {
        if (await this.cookiePopupButton.isVisible()) {
            await this.cookiePopupButton.click();
        }
    }
}

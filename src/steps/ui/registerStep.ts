import { DataTable, Given, Then, When } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { RegisterFormData, RegisterPage } from "../../pages/register.page";
import { pageFixture } from "../../support/pageFixture";

let registerPage: RegisterPage;
let registerFormData: RegisterFormData | undefined;

// Récupère les valeurs de la table et signale clairement toute donnée manquante.
function requiredValue(values: Record<string, string>, field: string): string {
    const value = values[field];
    if (value === undefined) {
        throw new Error(`La donnée "${field}" est manquante dans le tableau Gherkin.`);
    }
    return value;
}

// Convertit les valeurs textuelles de Gherkin en booléens pour les cases à cocher.
function booleanValue(values: Record<string, string>, field: string): boolean {
    const value = requiredValue(values, field);
    if (value !== "true" && value !== "false") {
        throw new Error(`La donnée "${field}" doit être "true" ou "false".`);
    }
    return value === "true";
}

// Prépare la page objet et ouvre la section d'inscription.
Given("je suis sur la page d'inscription", async function () {
    registerPage = new RegisterPage(pageFixture.page);
    registerFormData = undefined;
    await registerPage.navigate();
});

// Saisit les informations demandées sur le formulaire initial.
When("je saisis le nom {string}", async function (name: string) {
    await registerPage.fillName(name);
});

When("je saisis l'email {string}", async function (email: string) {
    await registerPage.fillEmail(email);
});

When("je clique sur le bouton d'inscription", async function () {
    await registerPage.clickSignup();
});

Then("je devrais accéder au formulaire de création de compte", async function () {
    await expect(registerPage.accountInfoHeading).toBeVisible();
});

// Vérifie le message de validation HTML5 pour une adresse mal formée.
Then("je devrais voir le message de validation de l'email", async function () {
    expect(await registerPage.getSignupEmailValidationMessage()).not.toBe("");
});

Then("je devrais voir l'erreur d'adresse email déjà utilisée", async function () {
    await expect(registerPage.signupErrorMessage).toHaveText("Email Address already exist!");
});

// Transforme la table Gherkin en données typées puis remplit le formulaire complet.
When("je complète le formulaire avec les informations suivantes", async function (dataTable: DataTable) {
    const values = dataTable.rowsHash();
    const title = requiredValue(values, "title");
    if (title !== "Mr." && title !== "Mrs.") {
        throw new Error('La donnée "title" doit être "Mr." ou "Mrs.".');
    }

    registerFormData = {
        title,
        password: requiredValue(values, "password"),
        day: requiredValue(values, "day"),
        month: requiredValue(values, "month"),
        year: requiredValue(values, "year"),
        newsletter: booleanValue(values, "newsletter"),
        offers: booleanValue(values, "offers"),
        firstName: requiredValue(values, "firstName"),
        lastName: requiredValue(values, "lastName"),
        company: requiredValue(values, "company"),
        address: requiredValue(values, "address"),
        address2: requiredValue(values, "address2"),
        country: requiredValue(values, "country"),
        state: requiredValue(values, "state"),
        city: requiredValue(values, "city"),
        zipcode: requiredValue(values, "zipcode"),
        mobileNumber: requiredValue(values, "mobileNumber"),
    };

    await registerPage.fillAccountForm(registerFormData);
});

// Vérifie les valeurs saisies sans soumettre la création du compte.
Then("les informations du formulaire de compte sont renseignées", async function () {
    const data = registerFormData;
    if (!data) {
        throw new Error("Les données du formulaire de compte n'ont pas été saisies.");
    }

    await expect(registerPage.accountInfoHeading).toBeVisible();
    await expect(registerPage.createAccountButton).toBeVisible();
    await expect(data.title === "Mr." ? registerPage.mrRadio : registerPage.mrsRadio).toBeChecked();
    await expect(registerPage.passwordInput).toHaveValue(data.password);
    await expect(registerPage.firstNameInput).toHaveValue(data.firstName);
    await expect(registerPage.lastNameInput).toHaveValue(data.lastName);
    await expect(registerPage.companyInput).toHaveValue(data.company);
    await expect(registerPage.addressInput).toHaveValue(data.address);
    await expect(registerPage.address2Input).toHaveValue(data.address2);
    await expect(registerPage.stateInput).toHaveValue(data.state);
    await expect(registerPage.cityInput).toHaveValue(data.city);
    await expect(registerPage.zipcodeInput).toHaveValue(data.zipcode);
    await expect(registerPage.mobileNumberInput).toHaveValue(data.mobileNumber);
    await expect(registerPage.newsletterCheckbox).toBeChecked({ checked: data.newsletter });
    await expect(registerPage.offersCheckbox).toBeChecked({ checked: data.offers });
});

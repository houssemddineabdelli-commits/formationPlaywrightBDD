import { Given, Then, When } from "@cucumber/cucumber";
import { LoginPage } from "../../pages/connexionPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";
//déclarer une instance de la classe LoginPage  (une etape partagee entre toutes les etapes du scenario)

let loginPage: LoginPage;

Given('je suis sur la page de connexion', async function () {
    loginPage = new LoginPage(pageFixture.page);
    //appel a la methode navigate
    await loginPage.navigate();
});

When('je saisis l\'email', async function () {
    await loginPage.fillEMail();
});

When('je saisis le mot de passe', async function () {
    await loginPage.fillPassword();

});

When('je clique sur le bouton de connexion', async function () {
    await loginPage.clickLoginButton();
});

Then('je devrais etre connecté avec succès et voir mon nom {string}', async function (resultatAttendu) {
    expect(await loginPage.getLoggedIn()).toContain(resultatAttendu);
});

When('je saisis l\'email invalide {string}', async function (email) {
    await loginPage.fillEmailInvalide(email);
});

When('je saisis le mot de passe invalide {string}', async function (password) {
    await loginPage.fillPasswordInvalide(password);
});

Then('je devrais voir le message d\'erreur {string}', async function (errorAtt) {

    if (errorAtt === 'Veuillez renseigner ce champ.') {
        expect(await loginPage.getValidationMessage()).toContain(errorAtt);
    }

    else {
        await expect(loginPage.errorMessage).toBeVisible({ timeout: 10000 });
        await expect(loginPage.errorMessage).toHaveText(errorAtt);
    }
});


import { Then, When } from "@cucumber/cucumber";
import { ChekoutPage } from "../../pages/checkoutPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

let checkoutPage: ChekoutPage;

When('je clique sur bouton Proceed to checkout', async function () {
    checkoutPage = new ChekoutPage(pageFixture.page);
    await checkoutPage.clickProceedToCheckoutButton();

});

Then('je devrais voir le récap de ma commande', async function () {
    await expect(checkoutPage.proceedToCheckOutMessage).toContainText('Checkout')
});

Then('je devrais voir le total de la commande finale', async function () {
    await expect(checkoutPage.checkoutLabel).toBeVisible();
});

When('je saisis le commentaire {string}', async function (commentaire) {
    await checkoutPage.saisirCommentaire(commentaire)
});

When('je clique sur le bouton place order', async function () {
    await checkoutPage.clickPlaceOrderButton()
});

Then('je devrais etre dasn la page paiement', async function () {
 await expect(checkoutPage.paymentLabel).toBeVisible()
});

Then('je saisis les informations de la carte bancaire', async function () {
    await checkoutPage.saisirCoordonneesBancaires()
});

Then('je confirme le paiement', async function () {
    await checkoutPage.clickPayAndConfirmButton()
});

Then('je devrais voir la confirmation de commande', async function () {
  await expect(checkoutPage.orderPlacedLabel).toBeVisible()
});

Then('le message de confirmation devrait contenir {string}', async function (message) {
    await expect(checkoutPage.congratsMessage).toContainText(message)
});
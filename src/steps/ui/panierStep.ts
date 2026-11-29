import { Then, When } from "@cucumber/cucumber";
import { PanierPage } from "../../pages/panierPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

let panierPage: PanierPage;

When('je survole le premier produit', async function () {
    panierPage = new PanierPage(pageFixture.page);
    await panierPage.survoleFirstProducts();
    this.prixProduit = await panierPage.getPrixProduit();
});

When('je clique sur le bouton Add To Cart du premier produit', async function () {
    await panierPage.clickAddToCart();
});

Then('un pop up de confirmation d\'ajout devrait s\'afficher', async function () {
    await expect(panierPage.modalConfirm).toBeVisible()
});

When('je clique sur le lien View Cart', async function () {
      await panierPage.clickViewCartButton()
});

Then('je vérifie la page panier', async function () {
    await expect(panierPage.proceedToCheckoutButton).toBeVisible();

});

Then('mon panier devrait contenir {int} produit', async function (quantite: number) {
    expect(await panierPage.checkQuantityPanier()).toEqual(quantite);
});

Then('je devrais voir le produit dans le panier', async function () {
    expect(await panierPage.produitVisibleDansLePanier).toBeVisible();
});

Then('le panier devrait afficher un prix valide', async function () {
    expect(await panierPage.checkValidPrice()).toContain(this.prixProduit);
});
//SCENARIO2
Then('je clique sur le bouton Add to Cart', async function () {
     this.prixProduit2 = await panierPage.getPrixProduit2();
    await panierPage.clickAddToCart2Button();
});
Then('le panier devrait afficher un prix conforme a partir de la page details', async function () {
    expect(await panierPage.checkValidPrice2()).toContain(this.prixProduit2);
});

// scenario 3

When('je change la quantité du produit à {int}', async function (qtt: number) {
    expect(await panierPage.changeAndGetQuantity(qtt)).toContain(qtt.toString())
});

Then('le produit devrait s\'afficher dans le panier avec la quantité selectionnée', async function () {
    expect(await panierPage.checkQuantityPanier()).toEqual(3);
});

Then('le prix total devrait correspondre au prix unitaire mutliplié par {int}', async function (qtte: number) {
    const prixUnitaireText = await panierPage.checkValidPrice(); //Rs.500
    const prixTotaleText = await panierPage.getTotalPrice();//Rs.1500

    const extractPrice = (text: string) => {
        return Number(text.replace('Rs.', '').trim());//500 // 1500
    }

    const prixUnitaire = extractPrice(prixUnitaireText);
    const prixTotal = extractPrice(prixTotaleText);

    expect(prixTotal).toBe(prixUnitaire * qtte);
});

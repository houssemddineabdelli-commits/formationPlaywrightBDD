import { Then, When } from "@cucumber/cucumber";
import { ProductsPage } from "../../pages/produitsPage";
import { expect } from "@playwright/test";
import { pageFixture } from "../../support/pageFixture";

When('je clique sur le bouton products', async function () {
    await pageFixture.productsPage.clickBtnProducts();
});

//SCENARIO 1

Then('je devrais voir la lite des produits', async function () {
    expect(pageFixture.productsPage.productsList).toBeVisible();
});

Then('le nombre de produits affichés devraient etre superieur à {int}', async function (count: number) {
    expect(await pageFixture.productsPage.getProductsCount()).toBeGreaterThan(count)
});

//SCENARIO 2
When('je recherche le produit {string}', async function (nomProduit) {
    await pageFixture.productsPage.searchProduct(nomProduit);
});

Then('je devrais voir un résultat de recherche', async function () {
    expect(pageFixture.productsPage.productItem.first()).toBeVisible();
});

Then('chaque résultat devrait contenir le mot {string}', async function (textAttendu) {
    const tabObtenu = await pageFixture.productsPage.getSearchResultText();
    for (const textObtenu of tabObtenu) {
        console.log(textObtenu)
        expect(textObtenu).toContain(textAttendu.toLowerCase());
    }
});

//SCENARIO 3
When('je clique sur le 1er produit', async function () {
    await pageFixture.productsPage.clickFirstProductDetailsButton();
});

Then('je devrais voir le nom du produit', async function () {
    const name = await pageFixture.productsPage.getProductName();
    expect(name.length).toBeGreaterThan(0);
});

Then('je devrais voir le prix du produit', async function () {
    expect(await pageFixture.productsPage.getProductPrice()).toContain('Rs.');
});

Then('je devrais voir la description du produit', async function () {
    expect(await pageFixture.productsPage.getProductDescription()).toContain('Availability:');
});
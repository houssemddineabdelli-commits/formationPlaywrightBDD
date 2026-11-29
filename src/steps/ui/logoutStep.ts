import { Then, When } from "@cucumber/cucumber";
import { LogOutPage } from "../../pages/logoutPage";
import { pageFixture } from "../../support/pageFixture";
import { expect } from "@playwright/test";

let logoutPage: LogOutPage;
When('je clique sur le bouton logout', async function () {
  logoutPage = new LogOutPage(pageFixture.page)
  await logoutPage.clickLogoutButton()
});

Then('je dois arriver sur la page d\'accueil', async function () {
   await expect(pageFixture.page).toHaveURL('https://www.automationexercise.com/login')

});


import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import { ProductsPage } from "./produitsPage";

export class PanierPage extends BasePage {


    readonly firstProduct: Locator;
    readonly addToCartButton: Locator;
    readonly modalConfirm: Locator;
    readonly viewCartButton: Locator;
    readonly proceedToCheckoutButton: Locator;
    readonly quantityPanier: Locator;
    readonly produitVisibleDansLePanier: Locator;
    readonly pricePanier: Locator;
    readonly prixProduit: Locator;
    readonly addToCart2: Locator;
    readonly prixProduit2: Locator;
    readonly quantityDetails: Locator;
    readonly totalPrice: Locator;
    constructor(page: Page) {
        super(page);
        this.firstProduct = page.locator('.features_items .col-sm-4').first();
        this.addToCartButton = page.locator('xpath=//body[1]/section[2]/div[1]/div[1]/div[2]/div[1]/div[2]/div[1]/div[1]/div[1]/a[1]')
        this.modalConfirm = page.locator('#cartModal')
        this.viewCartButton = page.locator('#cartModal a[href="/view_cart"]');
        this.proceedToCheckoutButton = page.getByText('Shopping Cart');
        this.quantityPanier = page.locator('.cart_quantity button');
        this.produitVisibleDansLePanier = page.locator('#product-1');
        this.pricePanier = page.locator('.cart_price p')
        //this.prixProduit = this.firstProduct.locator('.product-overlay h2');
        this.prixProduit = this.firstProduct.locator('.productinfo h2');
        this.addToCart2 = page.getByRole('button', { name: 'Add to cart' });
        //this.prixProduit2 = this.firstProduct.locator('.product-overlay h2');//THIS ONe
        this.prixProduit2 = page.locator('.product-information span span');
        this.quantityDetails = page.locator('input[name="quantity"]');
        this.totalPrice = page.locator('.cart_total p');
    }
    async survoleFirstProducts(): Promise<void> {
        await this.firstProduct.hover();
    }
    //async getPrixProduit(): Promise<string> {
        //return await this.prixProduit.textContent() ?? '';
    //}
    async getPrixProduit(): Promise<string> {
    return (await this.prixProduit.textContent())?.trim() ?? '';
}
    
    async clickAddToCart(): Promise<void> {
        await this.addToCartButton.click()
    }
    async clickViewCartButton(): Promise<void> {
        await this.viewCartButton.click()
    }
    async checkQuantityPanier(): Promise<number> {
        const quantite = await this.quantityPanier.textContent() ?? '';
        return parseInt(quantite.trim());
    }
    async checkValidPrice(): Promise<string> {
        return await this.pricePanier.textContent() ?? '';
    }
    //async getPrixProduit2(): Promise<string> {
      //  return await this.prixProduit2.textContent() ?? '';
    //}
    async getPrixProduit2(): Promise<string> {
    return (await this.prixProduit2.textContent())?.trim() ?? '';
}
    async clickAddToCart2Button(): Promise<void> {
        await this.addToCart2.click();
    }
    async checkValidPrice2(): Promise<string> {
        return await this.pricePanier.textContent() ?? '';
    }
    async changeAndGetQuantity(qtt: number): Promise<string> {
        await this.quantityDetails.fill(qtt.toString())
        return this.quantityDetails.inputValue()
    }
    async getTotalPrice(): Promise<string> {
        return await this.totalPrice.textContent() ?? '';
    }
}

import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class ProductsPage extends BasePage {
    //déclarer les locators

    readonly btnProducts: Locator;
    readonly productsList: Locator;
    readonly productItem: Locator;
    readonly searchInput: Locator;
    readonly searchBtn: Locator;
    readonly productDetailsButton: Locator;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productDesc: Locator;
    readonly clickedPrice: Locator;


    constructor(page: Page) {
        super(page);
        this.btnProducts = page.locator('a[href="/products"]');
        this.productsList = page.locator('.features_items');
        this.productItem = page.locator('.features_items .col-sm-4');
        this.searchInput = page.locator('#search_product');
        this.searchBtn = page.locator('#submit_search');
        this.productDetailsButton = page.locator('a[href="/product_details/1"]');
        this.productName = page.locator('.product-information h2');
        this.productPrice = page.locator('.product-information span span');
        this.productDesc = page.locator('.product-information p').nth(1);
        this.clickedPrice = page.locator('.single-products .productinfo.text-center h2').first();
    }

    async clickBtnProducts(): Promise<void> {
        await this.btnProducts.click();
    }

    async getProductsCount(): Promise<number> {
        return await this.productItem.count()
    }

    async searchProduct(nomProduit: string): Promise<void> {
        await this.searchInput.fill(nomProduit);
        await this.searchBtn.click();
    }

    async getSearchResultText(): Promise<string[]> {
        //////////////////////////ici
        const count = await this.productItem.count();
        const nomProduits: string[] = [];
        for (let i = 0; i < count; i++) {
            const text = await this.productItem.nth(i).locator('.productinfo p').textContent() ?? '';
            nomProduits.push(text.toLowerCase().trim());
        }

        return nomProduits;
    }

    async clickFirstProductDetailsButton(): Promise<void> {
        await this.productDetailsButton.click()
    }

    async getProductName(): Promise<string> {
        return await this.productName.textContent() ?? '';
    }

    async getProductPrice(): Promise<string> {
        return await this.productPrice.textContent() ?? '';
    }

    async getProductDescription(): Promise<string> {
        return await this.productDesc.textContent() ?? '';
    }

    async getClickedPrice(): Promise<string> {
        return await this.clickedPrice.textContent() ?? '';
    }
}
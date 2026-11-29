import { Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";
import 'dotenv/config';
import { config } from "../../config/configLoader";

export class ChekoutPage extends BasePage {


    readonly proceedToCheckoutButton: Locator;
    readonly commentaireField: Locator;
    readonly placeOrderButton: Locator;
    readonly nameOnCard: Locator;
    readonly cardNumber: Locator;
    readonly cVc: Locator;
    readonly expirationMonth: Locator;
    readonly expirationYear: Locator;
    readonly payAndConfirmButton: Locator;
    readonly proceedToCheckOutMessage: Locator;
    readonly checkoutLabel: Locator
    readonly paymentLabel: Locator;
    readonly orderPlacedLabel: Locator;
    readonly congratsMessage: Locator;

    constructor(page: Page) {
        super(page);
        this.proceedToCheckoutButton = page.locator('#do_action a.check_out');
        this.commentaireField = page.locator('#ordermsg textarea[name="message"]');
        this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cVc = page.locator('[data-qa="cvc"]')
        this.expirationMonth = page.locator('[data-qa="expiry-month"]')
        this.expirationYear = page.locator('[data-qa="expiry-year"]');
        this.payAndConfirmButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
        this.proceedToCheckOutMessage = page.locator('.breadcrumb li.active', { hasText: 'Checkout' });
        this.checkoutLabel = page.locator('#cart_items ol.breadcrumb li.active')
        this.paymentLabel = page.locator('.step-one h2.heading')
        this.orderPlacedLabel = page.locator('[data-qa="order-placed"]')
        this.congratsMessage = page.locator('.col-sm-9.col-sm-offset-1 p') //class="col-sm-9 col-sm-offset-1"

    }
    async clickProceedToCheckoutButton(): Promise<void> {
        await this.proceedToCheckoutButton.click()
    };

    async saisirCommentaire(commentaire: string): Promise<void> {
        commentaire = process.env.COMMENTAIRE || ""
        await this.commentaireField.fill(commentaire)
    }

    async clickPlaceOrderButton(): Promise<void> {
        await this.placeOrderButton.click()
    }

    async saisirCoordonneesBancaires(): Promise<void> {
        await this.nameOnCard.fill(config.payment.cardName);
        await this.cardNumber.fill(config.payment.cardNumber);
        await this.cVc.fill(config.payment.cvc);
        await this.expirationMonth.fill(config.payment.expiryMonth)
        await this.expirationYear.fill(config.payment.expiryYear)
        /*
        await this.nameOnCard.fill(process.env.NAME_ON_CARD || "")
        await this.cardNumber.fill(process.env.CARD_NUMBER || "")
        await this.cVc.fill(process.env.CVC || "")
        await this.expirationMonth.fill(process.env.EXPIRATION_MONTH || "")
        await this.expirationYear.fill(process.env.EXPIRATION_YEAR || "999")
        */

    }

    async clickPayAndConfirmButton(): Promise<void> {
        await this.payAndConfirmButton.click()
    }








}
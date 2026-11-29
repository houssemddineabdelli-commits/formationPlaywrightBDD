import { Page } from '@playwright/test'
import { ProductsPage } from '../pages/produitsPage';
export const pageFixture = {
  // @ts-ignore
  page: undefined as Page,
  // @ts-ignore
  productsPage: undefined as ProductsPage,
  //@ts-ignore
  checkoutPage: undefined as ChekoutPage,
};
import { expect, Page } from "@playwright/test";
import { NewProductPage } from "./new-product-page";

export class EditProductPage extends NewProductPage {
    constructor(page: Page) {
        super(page);
    }

    async oneEditPage(productName: string) {
        await expect(this.page.getByText(`Editing ${productName}`)).toBeVisible();
    }
}
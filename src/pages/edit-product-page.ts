import { expect, Page, request } from "@playwright/test";
import { NewProductPage } from "./new-product-page";
import { BASE_URL } from "../utils/constants-utils";
import * as allure from "allure-js-commons";

export class EditProductPage extends NewProductPage {
    constructor(page: Page) {
        super(page);
    }

    async oneEditPage(productName: string) {
        await allure.step(`User is on Edit Product page`, async () => {
            await expect(this.page.getByText(`Editing ${productName}`)).toBeVisible();
        });
    }

    getProductId() {
        let url = this.page.url();
        let urlPieces = url.split('/');
        return urlPieces[urlPieces.length - 1];
    }

    async deleteProductByApi() {
        let productId = this.getProductId();
        let requestCookie = await this.getCookies();
        let req = await request.newContext();
        await req.delete(`${BASE_URL}/api/products/${productId}`, {
            headers: {
                'Cookie': requestCookie
            }
        });
    }
}
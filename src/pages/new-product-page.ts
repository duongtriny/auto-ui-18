import { expect, Page, request } from "@playwright/test";
import { CommonPage } from "./common-page";
import { CREATE_PRODUCT_API } from "../utils/constants-utils";
import * as allure from "allure-js-commons";

export class NewProductPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await allure.step(`User is on New Product page`, async () => {
            await expect(this.page.getByText('Create a new product')).toBeVisible();
        });
    }

    async selectCategoryByLabel(category: string) {
        await allure.step(`Select product category "${category}"`, async () => {
            await this.page.getByRole('link', { name: 'Select category' }).click();
            let searchCategoriesLocator = this.page.getByPlaceholder('Search categories');
            await searchCategoriesLocator.click();
            await searchCategoriesLocator.clear();
            await searchCategoriesLocator.fill(category);
            await this.page.keyboard.press('Enter');
            let categoryButtonXpath = `(//h3[normalize-space()='${category}']/following::button[normalize-space()='Select'])[1]`;
            await this.page.locator(categoryButtonXpath).click();
        });
    }

    async createProductByApi(requestBody: any) {
        const random = new Date().getTime();
        let productName = `Giay Bitis - ${random}`;
        let sku = `SKU-${random}`;
        let urlKey = `giay-bitis-${random}`;
        requestBody.name = productName;
        requestBody.sku = sku;
        requestBody.url_key = urlKey;
        let requestCookie = await this.getCookies();
        let req = await request.newContext();
        await req.post(CREATE_PRODUCT_API, {
            headers: {
                'Cookie': requestCookie,
                'Content-Type': 'application/json'
            },
            data: requestBody
        });
        return {
            random: random,
            requestBody: requestBody
        }
    }
}


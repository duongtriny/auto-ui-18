import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";
import * as allure from "allure-js-commons";

export class CategoriesPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await allure.step("User is on Categories page", async () => {
            await expect(this.page.getByRole('heading', { name: 'Categories', level: 1 })).toBeVisible();
        });
    }
}

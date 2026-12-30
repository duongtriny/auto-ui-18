import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";
import * as allure from "allure-js-commons";

export class NewCategoryPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await allure.step("User is on New Category page", async () => {
            await expect(this.page.getByRole('heading', { name: 'Create a new category' })).toBeVisible();
        });
    }
}

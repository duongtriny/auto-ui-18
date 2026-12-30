import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";
import * as allure from "allure-js-commons";


export class DashboardPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await allure.step(`User is on Dashboard page`, async () => {
            await expect(this.page.getByText('Sale Statistics')).toBeVisible();
        });
    }
}
import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";

export class ProductsPage extends CommonPage {

    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        let xpath = `//h1[contains(concat(' ', @class, ' '), ' page-heading-title ') and normalize-space()='Products']`;
        await expect(this.page.locator(xpath)).toBeVisible();
    }


    async searchProductByKeyword(keyword: string) {
        let searchBoxLocator = this.page.locator('#keyword');
        await searchBoxLocator.click();
        await searchBoxLocator.clear();
        await searchBoxLocator.fill(keyword);
        await this.page.keyboard.press('Enter');

    }

    async viewProductByName(name: string) {
        await this.page.getByRole('link', { name: name }).click();
    }
}

import { Page } from "@playwright/test";

export class ProductsPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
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

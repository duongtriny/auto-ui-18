import { Page } from "@playwright/test";

export class NewProductPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async selectCategoryByLabel(category: string) {
        await this.page.getByRole('link', { name: 'Select category' }).click();
        let searchCategoriesLocator = this.page.getByPlaceholder('Search categories');
        await searchCategoriesLocator.click();
        await searchCategoriesLocator.clear();
        await searchCategoriesLocator.fill(category);
        await this.page.keyboard.press('Enter');
        let categoryButtonXpath = `(//h3[normalize-space()='${category}']/following::button[normalize-space()='Select'])[1]`;
        await this.page.locator(categoryButtonXpath).click();
    }
}


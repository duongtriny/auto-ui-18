import { Page } from "@playwright/test";

export async function selectCategoryByLabel(category: string, page: Page) {
    await page.getByRole('link', { name: 'Select category' }).click();
    let searchCategoriesLocator = page.getByPlaceholder('Search categories');
    await searchCategoriesLocator.click();
    await searchCategoriesLocator.clear();
    await searchCategoriesLocator.fill(category);
    await page.keyboard.press('Enter');
    let categoryButtonXpath = `(//h3[normalize-space()='${category}']/following::button[normalize-space()='Select'])[1]`;
    await page.locator(categoryButtonXpath).click();
}
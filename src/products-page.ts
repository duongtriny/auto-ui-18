import { Page } from "@playwright/test";

export async function searchProductByKeyword(keyword: string, page: Page) {
    let searchBoxLocator = page.locator('#keyword');
    await searchBoxLocator.click();
    await searchBoxLocator.clear();
    await searchBoxLocator.fill(keyword);
    await page.keyboard.press('Enter');

}

export async function viewProductByName(name: string, page: Page) {
    await page.getByRole('link', { name: name }).click();
}
import { Page } from "@playwright/test";

export async function clickButtonByLabel(label: string, page: Page) {
    await page.getByRole('button', { name: label }).click();
}

export async function inputTextByLabel(label: string, input: string, page: Page) {
    let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
    let inputLocator = page.locator(xpath);
    await inputLocator.click();
    await inputLocator.clear();
    await inputLocator.fill(input);
}

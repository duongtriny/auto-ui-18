import { expect, Page } from "@playwright/test";
import path from "path";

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

export async function selectMenuByLabel(label: string, page: Page) {
    let xpath = `//div[contains(concat(' ',@class,' '),' admin-nav ')]//a[normalize-space()='${label}']`;
    await page.locator(xpath).click();
}

export async function selectRadioOptionByLabel(label: string, option: string, page: Page) {
    let xpath = `(//label[normalize-space()='${label}']//following::label[normalize-space()='${option}'])[1]`;
    await page.locator(xpath).click();
}

export async function selectDropdownOptionByLabel(label: string, option: string, page: Page) {
    let xpath = `(//*[normalize-space()='${label}']/following::select)[1]`;
    await page.locator(xpath).selectOption({ label: option });
}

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

export async function uploadFileByLabel(label: string, filePath: string, page: Page) {
    let absolutePath = path.join(process.cwd(), filePath);
    let uploadXpath = `(//h2[normalize-space()='${label}']//following::input[@type='file'])[1]`;
    await page.locator(uploadXpath).setInputFiles(absolutePath);
}

export async function verifyNotificationMessage(message: string, page: Page) {
    let xpath = `//div[@role='alert' and normalize-space()='${message}']`;
    await expect(page.locator(xpath)).toBeVisible();
}
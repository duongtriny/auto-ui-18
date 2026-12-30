import { expect, Page } from "@playwright/test";
import path from "path";
import * as allure from "allure-js-commons";

export abstract class CommonPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    abstract onPage(): void;

    async clickButtonByLabel(label: string) {
        await allure.step(`Click on button "${label}"`, async () => {
            await this.page.getByRole('button', { name: label }).click();
        });
    }

    async clickLinkByLabel(label: string) {
        await allure.step(`Click on link "${label}"`, async () => {
            await this.page.getByRole('link', { name: label }).click();
        });
    }

    async inputTextByLabel(label: string, input: string) {
        await allure.step(`Fill value "${input}" into field "${label}"`, async () => {
            let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
            let inputLocator = this.page.locator(xpath);
            await inputLocator.click();
            await inputLocator.clear();
            await inputLocator.fill(input);
        });
    }

    async getInputValueByLabel(label: string) {
        let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
        let inputLocator = this.page.locator(xpath);
        return await inputLocator.inputValue();
    }

    async selectMenuByLabel(label: string) {
        await allure.step(`Select menu item "${label}"`, async () => {
            let xpath = `//div[contains(concat(' ',@class,' '),' admin-nav ')]//a[normalize-space()='${label}']`;
            await this.page.locator(xpath).click();
        });

    }

    async selectRadioOptionByLabel(label: string, option: string) {
        await allure.step(`Select raddio option "${option}" of radio group "${label}"`, async () => {
            let xpath = `(//label[normalize-space()='${label}']//following::label[normalize-space()='${option}'])[1]`;
            await this.page.locator(xpath).click();
        });
    }

    async selectDropdownOptionByLabel(label: string, option: string) {
        await allure.step(`Select option "${option}" in dropdown "${label}"`, async () => {
            let xpath = `(//*[normalize-space()='${label}']/following::select)[1]`;
            await this.page.locator(xpath).selectOption({ label: option });
        });
    }

    async uploadFileByLabel(label: string, filePath: string) {
        await allure.step(`Upload file "${filePath}" into field "${label}"`, async () => {
            let absolutePath = path.join(process.cwd(), filePath);
            let uploadXpath = `(//h2[normalize-space()='${label}']//following::input[@type='file'])[1]`;
            await this.page.locator(uploadXpath).setInputFiles(absolutePath);
        });
    }

    async verifyNotificationMessage(message: string) {
        await allure.step(`Verify notification message "${message}" is displayed`, async () => {
            let xpath = `//div[@role='alert' and normalize-space()='${message}']`;
            await expect(this.page.locator(xpath)).toBeVisible();
        });

    }

    async getCookies() {
        let cookies = await this.page.context().cookies();
        let asid = cookies.find(obj => obj.name == 'asid');
        let sid = cookies.find(obj => obj.name == 'sid');
        return `asid=${asid?.value};sid=${sid?.value}`;
    }

    async verifyValueOfField(field: string, value: string) {
        await allure.step(`Verify field "${field}" has value "${value}"`, async () => {
            expect(await this.getInputValueByLabel(field)).toEqual(value);
        });
    }
}
import { expect, Page } from "@playwright/test";
import path from "path";

export abstract class CommonPage {
    page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    abstract onPage(): void;

    async clickButtonByLabel(label: string) {
        await this.page.getByRole('button', { name: label }).click();
    }

    async inputTextByLabel(label: string, input: string) {
        let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
        let inputLocator = this.page.locator(xpath);
        await inputLocator.click();
        await inputLocator.clear();
        await inputLocator.fill(input);
    }

    async getInputValueByLabel(label: string) {
        let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
        let inputLocator = this.page.locator(xpath);
        return await inputLocator.inputValue();
    }

    async selectMenuByLabel(label: string) {
        let xpath = `//div[contains(concat(' ',@class,' '),' admin-nav ')]//a[normalize-space()='${label}']`;
        await this.page.locator(xpath).click();
    }

    async selectRadioOptionByLabel(label: string, option: string) {
        let xpath = `(//label[normalize-space()='${label}']//following::label[normalize-space()='${option}'])[1]`;
        await this.page.locator(xpath).click();
    }

    async selectDropdownOptionByLabel(label: string, option: string) {
        let xpath = `(//*[normalize-space()='${label}']/following::select)[1]`;
        await this.page.locator(xpath).selectOption({ label: option });
    }

    async uploadFileByLabel(label: string, filePath: string) {
        let absolutePath = path.join(process.cwd(), filePath);
        let uploadXpath = `(//h2[normalize-space()='${label}']//following::input[@type='file'])[1]`;
        await this.page.locator(uploadXpath).setInputFiles(absolutePath);
    }

    async verifyNotificationMessage(message: string) {
        let xpath = `//div[@role='alert' and normalize-space()='${message}']`;
        await expect(this.page.locator(xpath)).toBeVisible();
    }

    async getCookies() {
        let cookies = await this.page.context().cookies();
        let asid = cookies.find(obj => obj.name == 'asid');
        let sid = cookies.find(obj => obj.name == 'sid');
        return `asid=${asid?.value};sid=${sid?.value}`;
    }
}
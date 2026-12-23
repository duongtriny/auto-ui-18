import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";

export class LoginPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await expect(this.page.locator('.admin-login-form')).toBeVisible();
    }

    async login() {
        await this.inputTextByLabel('Email', 'test@with.me');
        await this.inputTextByLabel('Password', '1234567890');
        await this.clickButtonByLabel('SIGN IN');
    }
}
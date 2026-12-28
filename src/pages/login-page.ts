import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";
import { ADMIN_PASSWORD, ADMIN_USERNAME } from "../utils/constants-utils";

export class LoginPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await expect(this.page.locator('.admin-login-form')).toBeVisible();
    }

    async login() {
        await this.inputTextByLabel('Email', ADMIN_USERNAME);
        await this.inputTextByLabel('Password', ADMIN_PASSWORD);
        await this.clickButtonByLabel('SIGN IN');
    }
}
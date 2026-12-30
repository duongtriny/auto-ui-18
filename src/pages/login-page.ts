import { expect, Page } from "@playwright/test";
import { CommonPage } from "./common-page";
import { ADMIN_PASSWORD, ADMIN_USERNAME } from "../utils/constants-utils";
import * as allure from "allure-js-commons";


export class LoginPage extends CommonPage {
    constructor(page: Page) {
        super(page);
    }

    async onPage() {
        await allure.step(`User is on Login page`, async () => {
            await expect(this.page.locator('.admin-login-form')).toBeVisible();
        });
    }

    async login() {
        await allure.step(`Admin logins`, async () => {
            await this.inputTextByLabel('Email', ADMIN_USERNAME);
            await this.inputTextByLabel('Password', ADMIN_PASSWORD);
            await this.clickButtonByLabel('SIGN IN');
        });
    }
}
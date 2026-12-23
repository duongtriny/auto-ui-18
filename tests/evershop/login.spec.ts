import { test, expect, Page } from '@playwright/test';
import { LoginPage } from '../../src/pages/login-page';

test('Verify login sucessful', async ({ page }) => {
    let loginPage = new LoginPage(page);
    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect(page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await loginPage.inputTextByLabel('Email', 'test@with.me');
    //3. Input password
    await loginPage.inputTextByLabel('Password', '1234567890');
    //4. Click Sign in
    await loginPage.clickButtonByLabel('SIGN IN');
    //5. Verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();
});

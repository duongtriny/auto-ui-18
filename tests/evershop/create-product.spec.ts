import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel, inputTextByLabel } from '../../src/common';

test('Verify create product sucessful', async ({ page }) => {
    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect(page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await inputTextByLabel('Email', 'test@with.me', page);
    //3. Input password
    await inputTextByLabel('Password', '1234567890', page);
    //4. Click Sign in
    await clickButtonByLabel('SIGN IN', page);
    //5. Verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();
});
import { test, expect, Page } from '@playwright/test';

test('Verify login sucessful', async ({ page }) => {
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

async function clickButtonByLabel(label: string, page: Page) {
    await page.getByRole('button', { name: label }).click();
}

async function inputTextByLabel(label: string, input: string, page: Page) {
    let xpath = `(//label[normalize-space()='${label}']//following::*[self::input or self::textarea])[1]`;
    let inputLocator = page.locator(xpath);
    await inputLocator.click();
    await inputLocator.clear();
    await inputLocator.fill(input);
}

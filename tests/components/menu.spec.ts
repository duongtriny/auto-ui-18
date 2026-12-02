import { test, expect, Page } from '@playwright/test';

test('Verify menu', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/menu');
    await selectMenuItemByLabel('My Menu', 'Option 2', page);
    await expect(page.getByText('Current value: setting:2')).toBeVisible();
});

async function selectMenuItemByLabel(label: string, item: string, page: Page) {
    let menuXpath = `//li[contains(concat(' ',@class,' '),' ant-menu-submenu ') and normalize-space()='${label}']`;
    await page.locator(menuXpath).hover();
    let itemXpath = `//li[@role='menuitem' and normalize-space()='${item}']`;
    await page.locator(itemXpath).click();
}
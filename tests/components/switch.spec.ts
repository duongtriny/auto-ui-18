import { test, expect, Page } from '@playwright/test';

test('Verify switch', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/switch');
    await selectSwitchByLabel('Enable Feature', 'on', page);
    await expect(page.getByText('Current Value: true')).toBeVisible();
    await selectSwitchByLabel('Enable Feature', 'off', page);
    await expect(page.getByText('Current Value: false')).toBeVisible();
});

async function selectSwitchByLabel(label: string, action: 'on' | 'off', page: Page) {
    let xpath = `(//label[normalize-space()='${label}']//following::button[contains(concat(' ', @class, ' '), ' ant-switch ')])[1]`;
    let switchLocator = page.locator(xpath);
    let currentStatus = await switchLocator.getAttribute('aria-checked');
    if ((currentStatus == 'true' && action == 'off') || (currentStatus == 'false' && action == 'on')) {
        await switchLocator.click();
    }
}
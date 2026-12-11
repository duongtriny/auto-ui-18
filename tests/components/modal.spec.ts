import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from '../elements/button.spec';

test('Verify modal', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/modal');
    await clickButtonByLabel('Show Confirm', page);
    await clickButtonByLabel('Yes', page);
    await expect(page.getByText('Status: OK')).toBeVisible();
});
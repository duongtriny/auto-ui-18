import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from './elements/button.spec';

test('Verify alert', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/alerts');
    page.on('dialog', dialog => dialog.accept());
    await clickButtonByLabel('Show Confirm', page);
    expect(page.getByText('Selected value: OK')).toBeVisible();
});

test('Verify alert with input', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/alerts');
    page.on('dialog', dialog => dialog.accept('ABC'));
    await clickButtonByLabel('Show Prompt', page);
    expect(page.getByText('Entered value: ABC')).toBeVisible();
});


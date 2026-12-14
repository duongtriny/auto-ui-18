import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from './elements/button.spec';

test('Verify window', async ({ page, context }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/windows');
    let newPageEvent = context.waitForEvent('page');
    await clickButtonByLabel('Open New Tab', page);
    let newPage = await newPageEvent;
    await expect(newPage.getByText('Welcome to Test With Me')).toBeVisible();
    await expect(page.getByText('Open New Window').first()).toBeVisible();
});


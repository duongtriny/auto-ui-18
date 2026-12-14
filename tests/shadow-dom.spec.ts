import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel, clickButtonByLabel2 } from './elements/button.spec';

test('Verify shadow', async ({ page, context }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/shadow-dom');
    await page.getByRole('textbox', {
        name: 'Name:'
    }).fill('Test With Me');
    await clickButtonByLabel2('Submit', page);
    await expect(page.getByText('What you just type: Test With Me')).toBeVisible();
});


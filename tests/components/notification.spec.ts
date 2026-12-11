import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from '../elements/button.spec';

test('Verify notification', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/notification');
    await clickButtonByLabel('Success', page);
    await verifyNotification('Notification SUCCESS', 'You have clicked the SUCCESS button.', page);
});

async function verifyNotification(title: string, description: string, page: Page) {
    let titleXpath = `//div[contains(concat(' ',@class,' '),' ant-notification-notice-title ') and normalize-space()='${title}']`;
    await expect(page.locator(titleXpath)).toBeVisible();
    let descriptionXpath = `//div[contains(concat(' ',@class,' '),' ant-notification-notice-description ') and normalize-space()='${description}']`;
    await expect(page.locator(descriptionXpath)).toBeVisible();
}
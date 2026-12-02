import { test, expect, Page } from '@playwright/test';
import path from 'path';

test('Verify upload file', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/upload');
    await uploadFileByLabel('Upload File', 'data/imgs/iphone-18-pro-max.webp', page);
    await expect(page.getByText('iphone-18-pro-max.webp')).toBeVisible();
});

async function uploadFileByLabel(label: string, filePath: string, page: Page) {
    let absolutePath = path.join(process.cwd(), filePath);
    let uploadXpath = `(//label[normalize-space()='${label}']//following::input[@type='file'])[1]`;
    await page.locator(uploadXpath).setInputFiles(absolutePath);
}
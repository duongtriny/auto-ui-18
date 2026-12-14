import { test, expect, Page } from '@playwright/test';
import { clickButtonByLabel } from './elements/button.spec';

test('Verify iframe', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/frames');
    let iframeXpath = `//iframe[@title='Example Frame']`;
    let iframe = page.locator(iframeXpath).contentFrame();
    await iframe.getByText('API Automation Java/JS').click();
    await expect(iframe.getByText('Nâng tầm kỹ năng kiểm thử, chinh phục đỉnh cao sự nghiệp với khóa học API Automation Testing chuyên sâu.')).toBeVisible();
});


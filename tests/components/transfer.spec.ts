import { test, expect, Page } from '@playwright/test';

test('Verify transfer', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/transfer');
    let items = ['Apple', "Banana"];
    await transferItemsByLabel('Transfer', items, 'Source', page);
    let currentSourceItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Source', page);
    let currentTargetItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Target', page);
    expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
    expect(currentTargetItems).toEqual(expect.arrayContaining(items));
    items = ['Orange', "Pineapple"];
    await transferItemsByLabel('Transfer', items, 'Target', page);
    currentSourceItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Target', page);
    currentTargetItems = await getCurrentItemsOfPanelByLabel('Transfer', 'Source', page);
    expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
    expect(currentTargetItems).toEqual(expect.arrayContaining(items));
});

async function transferItemsByLabel(label: string, items: string[], source: 'Source' | 'Target', page: Page) {
    let transferSourcePanelXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-transfer-section ') and
     .//*[contains(concat(' ',@class,' '),' ant-transfer-list-header-title ') and normalize-space()='${source}']][1]`;
    let transferSourcePanelLocator = page.locator(transferSourcePanelXpath);
    for (let item of items) {
        let itemXpath = `//li[normalize-space()='${item}']`;
        await transferSourcePanelLocator.locator(itemXpath).click();
    }
    let direction = source == 'Source' ? 'right' : 'left';
    let moveToTargetButtonXpath = `//div[contains(concat(' ',@class,' '),' ant-transfer-actions ')]//button[.//span[@aria-label='${direction}']]`;
    await page.locator(moveToTargetButtonXpath).click();
}

async function getCurrentItemsOfPanelByLabel(label: string, panel: 'Source' | 'Target', page: Page) {
    let transferSourcePanelXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-transfer-section ') and
     .//*[contains(concat(' ',@class,' '),' ant-transfer-list-header-title ') and normalize-space()='${panel}']][1]`;
    let transferSourcePanelLocator = page.locator(transferSourcePanelXpath);
    return await transferSourcePanelLocator.locator('li').allTextContents();
}
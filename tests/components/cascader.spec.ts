import { test, expect, Page } from '@playwright/test';

test('Verify cascader', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/cascader');
    await selectCascaderItemByLabel('Cascader', ['Tho', 'Test', 'API'], page);
    await expect(page.getByText('Current value: Tho, Test, API')).toBeVisible();

});

async function selectCascaderItemByLabel(label: string, items: string[], page: Page) {
    let cascaderXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-cascader ')])[1]`;
    await page.locator(cascaderXpath).click();
    for (let i = 0; i < items.length; i++) {
        let itemXpath = `//ul[${i + 1}]//li[@role='menuitemcheckbox' and normalize-space()='${items[i]}']`;
        await page.locator(itemXpath).click();
    }
}

test('Verify cascader multiple values', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/cascader');
    await selectCascaderItemsByLabel('Cascader multiple values', ['Bamboo', 'Little'], ['Toy Fish', 'Toy Bird'], page);
    await expect(page.getByText("Current value: bamboo, little, fishbamboo, little, bird")).toBeVisible();
    await selectCascaderItemsByLabel('Cascader multiple values', ['Bamboo'], ['Little'], page);
    await expect(page.getByText("Current value: bamboo")).toBeVisible();
});

async function selectCascaderItemsByLabel(label: string, paths: string[], items: string[], page: Page) {
    let cascaderXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-cascader ')])[1]`;
    let cascaderLocator = page.locator(cascaderXpath);
    await cascaderLocator.click();
    for (let i = 0; i < paths.length; i++) {
        let itemXpath = `//ul[${i + 1}]//li[@role='menuitemcheckbox' and normalize-space()='${paths[i]}']`;
        await page.locator(itemXpath).click();
    }
    for (let i = 0; i < items.length; i++) {
        let itemXpath = `//ul[${paths.length + 1}]//li[@role='menuitemcheckbox' and normalize-space()='${items[i]}']`;
        let itemLocator = page.locator(itemXpath);
        await itemLocator.locator('.ant-cascader-checkbox').click();
    }
    await cascaderLocator.click();
}
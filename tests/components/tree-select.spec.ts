import { test, expect, Page } from '@playwright/test';

test('Verify tree select', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/tree-select');
    await selectTreeItemByLabel('Tree Select', ['Light', 'Pine'], page);
    await expect(page.getByText('Current value: pine')).toBeVisible();
    await selectTreeItemByLabel('Tree Select', ['Light', 'Cedar'], page);
    await expect(page.getByText('Current value: cedar')).toBeVisible();
});

async function selectTreeItemByLabel(label: string, path: string[], page: Page) {
    let treeSelectXpath = `//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-tree-select ')][1]`;
    await page.locator(treeSelectXpath).click();
    for (let i = 0; i < path.length; i++) {
        if (i != path.length - 1) {
            let treeSwitcherXpath = `//div[@role='treeitem' and normalize-space()='${path[i]}']//span[contains(concat(' ', @class, ' '), ' ant-select-tree-switcher ')]`;
            let treeSwitcherLocator = page.locator(treeSwitcherXpath);
            let classString = await treeSwitcherLocator.getAttribute('class');
            let isOpen = ` ${classString} `.includes(' ant-select-tree-switcher_open ');
            if (!isOpen) {
                await treeSwitcherLocator.click();
            }
        } else {
            let itemXpath = `//div[@role='treeitem' and normalize-space()='${path[i]}']//span[contains(concat(' ', @class, ' '), ' ant-select-tree-node-content-wrapper ')]`;
            await page.locator(itemXpath).click();
        }
    }
}
import { test, expect, Page } from '@playwright/test';

test('Verify drag and drop', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/drag-n-drop');
    let items = ['Apple', 'Banane'];
    await dragNdropItemsByLabel('Drag n Drop', items, 'Source', page);
    let currentSourceItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Source', page);
    let currentTargetItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Target', page);
    expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
    expect(currentTargetItems).toEqual(expect.arrayContaining(items));
    items = ['Mango', 'Pineapple'];
    await dragNdropItemsByLabel('Drag n Drop', items, 'Target', page);
    currentSourceItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Target', page);
    currentTargetItems = await getCurrentItemsOfPanelByLabel('Drag n Drop', 'Source', page);
    expect(currentSourceItems).not.toEqual(expect.arrayContaining(items));
    expect(currentTargetItems).toEqual(expect.arrayContaining(items));
});

async function dragNdropItemsByLabel(label: string, items: string[], source: 'Source' | 'Target', page: Page) {
    let dragDropSourcePanelXpath = `(//label[normalize-space()='${label}']/following::div[contains(concat(' ' , @class, ' '),
     ' ant-space-item ')]//div[contains(concat(' ' , @class, ' '), ' border-teal-500 ')])[1]`;
    let dragDropSourcePanelLocator = page.locator(dragDropSourcePanelXpath);
    let dragDropTargetPanelXpath = `(//label[normalize-space()='${label}']/following::div[contains(concat(' ' , @class, ' '),
     ' ant-space-item ')]//div[contains(concat(' ' , @class, ' '), ' border-orange-500 ')])[1]`;
    let dragDropTargetPanelLocator = page.locator(dragDropTargetPanelXpath);
    for (let item of items) {
        let itemXpath = `//button[normalize-space()='${item}']`;
        if (source == 'Source') {
            await dragDropSourcePanelLocator.locator(itemXpath).dragTo(dragDropTargetPanelLocator);
        } else {
            await dragDropTargetPanelLocator.locator(itemXpath).dragTo(dragDropSourcePanelLocator);
        }
    }
}

async function getCurrentItemsOfPanelByLabel(label: string, panel: 'Source' | 'Target', page: Page) {
    let currentPanel = panel == 'Source' ? 'border-teal-500' : 'border-orange-500';
    let dragDropSourcePanelXpath = `(//label[normalize-space()='${label}']/following::div[contains(concat(' ' , @class, ' '),
     ' ant-space-item ')]//div[contains(concat(' ' , @class, ' '), ' ${currentPanel} ')])[1]`;
    let dragDropSourcePanelLocator = page.locator(dragDropSourcePanelXpath);
    return await dragDropSourcePanelLocator.locator('button').allTextContents();
}
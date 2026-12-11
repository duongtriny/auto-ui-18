import { test, expect, Page } from '@playwright/test';
import { expectedTableData } from '../../data/table/table-test-data';

test('Verify table', async ({ page }) => {
    await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/table');
    let expectedHeaders = ['Name', 'Address', 'Age', 'Tags'];
    let actualTableData = await getTabelDataByLabel('Table', expectedHeaders, page);
    let sortedActual = sortJson(actualTableData);
    let sortedExpected = sortJson(expectedTableData);
    expect(sortedActual.length).toEqual(sortedExpected.length);
    expect(sortedActual).toEqual(expect.arrayContaining(sortedExpected));
});


async function getTabelDataByLabel(label: string, expectedHeaders: string[], page: Page) {
    let tableXpath = `(//span[contains(concat(' ', @class, ' '), ' ant-divider-inner-text ') and normalize-space()='${label}']/following::table)[1]`;
    let rowsData = [];
    let nextButtonXpath = `(//span[contains(concat(' ', @class, ' '), ' ant-divider-inner-text ') and normalize-space()='${label}']/following::li[@title='Next Page'])[1]`;
    let isDisable;
    do {
        let tableLocator = page.locator(tableXpath);
        await page.waitForTimeout(1000);
        let actualHeaders = await tableLocator.locator('//thead//th').allTextContents();
        let indexMapping: Record<string, number> = {};
        for (let expectedHeader of expectedHeaders) {
            let currentActualIndex = actualHeaders.indexOf(expectedHeader);
            indexMapping[`${expectedHeader}`] = currentActualIndex;
        }
        let rows = await tableLocator.locator('//tbody//tr').all();

        for (let row of rows) {
            let rowData: Record<string, any> = {};
            for (let expectedHeader of expectedHeaders) {
                let tdXpath = `//td[${indexMapping[expectedHeader] + 1}]`;
                let tdValue;
                if (expectedHeader == 'Tags') {
                    let tagsSelector = '.ant-tag';
                    tdValue = await row.locator(tdXpath).locator(tagsSelector).allTextContents();
                } else {
                    tdValue = await row.locator(tdXpath).textContent();
                }
                rowData[expectedHeader] = tdValue ?? '';
            }
            rowsData.push(rowData);
        }
        isDisable = await page.locator(nextButtonXpath).getAttribute('aria-disabled');
        if (isDisable == 'false') {
            await page.locator(nextButtonXpath).click();
        }
    } while (isDisable == 'false');

    return rowsData;
}


function sortJson(value: any): any {
    // Array → sort values
    if (Array.isArray(value)) {
        return value
            .map(sortJson)
            .sort((a, b) => {
                return JSON.stringify(a).localeCompare(JSON.stringify(b));
            });
    }

    // Object → sort keys
    if (value !== null && typeof value === "object") {
        const sorted: { [key: string]: any } = {};
        Object.keys(value)
            .sort()
            .forEach(key => {
                sorted[key] = sortJson(value[key]);
            });
        return sorted;
    }

    return value;
}
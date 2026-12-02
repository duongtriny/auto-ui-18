import { test, expect, Page } from '@playwright/test';

let inputs = [11, 59];
for (let input of inputs) {
    test(`Verify slider with value: ${input}`, async ({ page }) => {
        await page.goto('https://test-with-me-app.vercel.app/learning/web-elements/components/slider');
        await selectSliderValueByLabel('Volume', input, page);
        await expect(page.getByText(`Current Value: ${input}`)).toBeVisible();
    });
}


async function selectSliderValueByLabel(label: string, input: number, page: Page) {
    let sliderXpath = `(//label[normalize-space()='${label}']//following::div[contains(concat(' ',@class,' '),' ant-slider-rail ')])[1]`;
    let sliderLocator = page.locator(sliderXpath);
    let boudingBox = await sliderLocator.boundingBox();
    let x = boudingBox?.x ?? 0;
    let y = boudingBox?.y ?? 0;
    let width = boudingBox?.width ?? 0;
    let height = boudingBox?.height ?? 0;
    let beClickedX = x + width / 100 * input;
    let beClickedY = y + height / 2;
    await page.mouse.click(beClickedX, beClickedY);
}
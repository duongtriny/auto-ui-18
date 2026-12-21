import { test, expect } from '@playwright/test';
import { clickButtonByLabel, getInputValueByLabel, inputTextByLabel, selectDropdownOptionByLabel, selectMenuByLabel, selectRadioOptionByLabel, uploadFileByLabel, verifyNotificationMessage } from '../../src/common';
import { selectCategoryByLabel } from '../../src/new-product-page';
import { searchProductByKeyword, viewProductByName } from '../../src/products-page';

test('Verify create product sucessful', async ({ page }) => {
    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect(page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await inputTextByLabel('Email', 'test@with.me', page);
    //3. Input password
    await inputTextByLabel('Password', '1234567890', page);
    //4. Click Sign in
    await clickButtonByLabel('SIGN IN', page);
    //5. Verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();
    //6. Select menu "New Product"
    await selectMenuByLabel('New Product', page)
    //7. Veify it's on paeg New Product
    await expect(page.getByText('Create a new product')).toBeVisible();
    //8. Input values
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await inputTextByLabel('Name', productName, page);
    await inputTextByLabel('SKU', `SKU-${random}`, page);
    await inputTextByLabel('Price', '200', page);
    await inputTextByLabel('Weight', '0.1', page);
    await inputTextByLabel('Quantity', '100', page);
    await inputTextByLabel('Url key', `giay-bitis-${random}`, page);
    await inputTextByLabel('Meta title', 'Meta title', page);
    await inputTextByLabel('Meta keywords', 'Meta keywords', page);
    await inputTextByLabel('Meta description', 'Meta description', page);
    await selectRadioOptionByLabel('Status', 'Disabled', page);
    await selectRadioOptionByLabel('Visibility', 'Not visible', page);
    await selectRadioOptionByLabel('Manage stock?', 'No', page);
    await selectRadioOptionByLabel('Stock availability', 'No', page);
    await selectDropdownOptionByLabel('Tax class', 'Taxable Goods', page);
    await selectDropdownOptionByLabel('Attribute group', 'Default', page);
    await selectDropdownOptionByLabel('Color', 'Black', page);
    await selectDropdownOptionByLabel('Size', 'XL', page);
    await selectCategoryByLabel('Men', page);
    await uploadFileByLabel('Media', 'data/imgs/bitis.webp', page);
    await clickButtonByLabel('Save', page);
    await verifyNotificationMessage('Product saved successfully!', page);
    await selectMenuByLabel('Products', page)
    await searchProductByKeyword(random.toString(), page);
    await viewProductByName(productName, page);
    await expect(page.getByText(`Editing ${productName}`)).toBeVisible();
    expect(await getInputValueByLabel('Name', page)).toEqual(productName);
    expect(await getInputValueByLabel('SKU', page)).toEqual(`SKU-${random}`);
    expect(await getInputValueByLabel('Price', page)).toEqual('200');
    expect(await getInputValueByLabel('Weight', page)).toEqual('0.1');
    expect(await getInputValueByLabel('Quantity', page)).toEqual('100');
    expect(await getInputValueByLabel('Url key', page)).toEqual(`giay-bitis-${random}`);
    expect(await getInputValueByLabel('Meta title', page)).toEqual('Meta title');
    expect(await getInputValueByLabel('Meta keywords', page)).toEqual('Meta keywords');
    expect(await getInputValueByLabel('Meta description', page)).toEqual('Meta description');
});
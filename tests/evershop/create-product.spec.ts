import { test, expect } from '@playwright/test';
import { CommonPage } from '../../src/common-page';
import { NewProductPage } from '../../src/new-product-page';
import { ProductsPage } from '../../src/products-page';

test('Verify create product sucessful', async ({ page }) => {
    let commonPage = new CommonPage(page);
    let newProducPage = new NewProductPage(page);
    let productsPage = new ProductsPage(page);
    await page.goto('http://localhost:3000/admin/login');
    //1. Validate page is displayed
    await expect(page.locator('.admin-login-form')).toBeVisible();
    //2. Input email
    await commonPage.inputTextByLabel('Email', 'test@with.me');
    //3. Input password
    await commonPage.inputTextByLabel('Password', '1234567890');
    //4. Click Sign in
    await commonPage.clickButtonByLabel('SIGN IN');
    //5. Verify it's on home page
    await expect(page.getByText('Sale Statistics')).toBeVisible();
    //6. Select menu "New Product"
    await commonPage.selectMenuByLabel('New Product')
    //7. Veify it's on paeg New Product
    await expect(page.getByText('Create a new product')).toBeVisible();
    //8. Input values
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await commonPage.inputTextByLabel('Name', productName);
    await commonPage.inputTextByLabel('SKU', `SKU-${random}`);
    await commonPage.inputTextByLabel('Price', '200');
    await commonPage.inputTextByLabel('Weight', '0.1');
    await commonPage.inputTextByLabel('Quantity', '100');
    await commonPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await commonPage.inputTextByLabel('Meta title', 'Meta title');
    await commonPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await commonPage.inputTextByLabel('Meta description', 'Meta description');
    await commonPage.selectRadioOptionByLabel('Status', 'Disabled');
    await commonPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await commonPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await commonPage.selectRadioOptionByLabel('Stock availability', 'No');
    await commonPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await commonPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await commonPage.selectDropdownOptionByLabel('Color', 'Black');
    await commonPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProducPage.selectCategoryByLabel('Men');
    await commonPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
    await commonPage.clickButtonByLabel('Save');
    await commonPage.verifyNotificationMessage('Product saved successfully!');
    await commonPage.selectMenuByLabel('Products')
    await productsPage.searchProductByKeyword(random.toString());
    await productsPage.viewProductByName(productName);
    await expect(page.getByText(`Editing ${productName}`)).toBeVisible();
    expect(await commonPage.getInputValueByLabel('Name')).toEqual(productName);
    expect(await commonPage.getInputValueByLabel('SKU')).toEqual(`SKU-${random}`);
    expect(await commonPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await commonPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await commonPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await commonPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${random}`);
    expect(await commonPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await commonPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await commonPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
});
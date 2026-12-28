import { test, expect } from '@playwright/test';
import { NewProductPage } from '../../src/pages/new-product-page';
import { ProductsPage } from '../../src/pages/products-page';
import { LoginPage } from '../../src/pages/login-page';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { EditProductPage } from '../../src/pages/edit-product-page';
import { LOGIN_URL } from '../../src/utils/constants-utils';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let newProductPage: NewProductPage;
let productsPage: ProductsPage;
let editProductPage: EditProductPage;

test.beforeEach('Before each', async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    newProductPage = new NewProductPage(page);
    productsPage = new ProductsPage(page);
    editProductPage = new EditProductPage(page);
    await page.goto(LOGIN_URL);
    await loginPage.onPage();
    await loginPage.login();
    await dashboardPage.onPage();
});

test('Verify create product sucessful 1', async () => {
    await dashboardPage.selectMenuByLabel('New Product')
    await newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await newProductPage.inputTextByLabel('Name', productName);
    await newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await newProductPage.inputTextByLabel('Price', '200');
    await newProductPage.inputTextByLabel('Weight', '0.1');
    await newProductPage.inputTextByLabel('Quantity', '100');
    await newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProductPage.selectCategoryByLabel('Men');
    await newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
    await newProductPage.clickButtonByLabel('Save');
    await newProductPage.verifyNotificationMessage('Product saved successfully!');
    await newProductPage.selectMenuByLabel('Products');
    await productsPage.onPage();
    await productsPage.searchProductByKeyword(random.toString());
    await productsPage.viewProductByName(productName);
    await editProductPage.oneEditPage(productName);
    expect(await editProductPage.getInputValueByLabel('Name')).toEqual(productName);
    expect(await editProductPage.getInputValueByLabel('SKU')).toEqual(`SKU-${random}`);
    expect(await editProductPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await editProductPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await editProductPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await editProductPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${random}`);
    expect(await editProductPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await editProductPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
    await editProductPage.deleteProductByApi();
});

test('Verify create product sucessful 2', async () => {
    await dashboardPage.selectMenuByLabel('New Product')
    await newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await newProductPage.inputTextByLabel('Name', productName);
    await newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await newProductPage.inputTextByLabel('Price', '200');
    await newProductPage.inputTextByLabel('Weight', '0.1');
    await newProductPage.inputTextByLabel('Quantity', '100');
    await newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProductPage.selectCategoryByLabel('Men');
    await newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
    await newProductPage.clickButtonByLabel('Save');
    await newProductPage.verifyNotificationMessage('Product saved successfully!');
    await newProductPage.selectMenuByLabel('Products');
    await productsPage.onPage();
    await productsPage.searchProductByKeyword(random.toString());
    await productsPage.viewProductByName(productName);
    await editProductPage.oneEditPage(productName);
    expect(await editProductPage.getInputValueByLabel('Name')).toEqual(productName);
    expect(await editProductPage.getInputValueByLabel('SKU')).toEqual(`SKU-${random}`);
    expect(await editProductPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await editProductPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await editProductPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await editProductPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${random}`);
    expect(await editProductPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await editProductPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
    await editProductPage.deleteProductByApi();
});

test('Verify create product failed by server error', async ({ page }) => {
    await dashboardPage.selectMenuByLabel('New Product')
    await newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await newProductPage.inputTextByLabel('Name', productName);
    await newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await newProductPage.inputTextByLabel('Price', '200');
    await newProductPage.inputTextByLabel('Weight', '0.1');
    await newProductPage.inputTextByLabel('Quantity', '100');
    await newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await newProductPage.selectCategoryByLabel('Men');
    await newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');

    page.route('**/api/products', async route => {
        await route.fulfill({
            status: 500,
            contentType: 'application/json',
            json: {
                error: {
                    status: 500,
                    message: "Detailed error message describing what went wrong"
                }
            }
        })
    });

    await newProductPage.clickButtonByLabel('Save');
    await newProductPage.verifyNotificationMessage('Detailed error message describing what went wrong');
});
import { test, expect } from '@playwright/test';
import { NewProductPage } from '../../src/pages/new-product-page';
import { ProductsPage } from '../../src/pages/products-page';
import { LoginPage } from '../../src/pages/login-page';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { EditProductPage } from '../../src/pages/edit-product-page';
import createProductBody from '../../data/products/create-new-product-data.json';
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

test('Verify edit product sucessful', async () => {
    let productData = await newProductPage.createProductByApi(createProductBody);
    await newProductPage.selectMenuByLabel('Products');
    await productsPage.onPage();
    await productsPage.searchProductByKeyword(productData.random.toString());
    await productsPage.viewProductByName(productData.requestBody.name);
    await editProductPage.oneEditPage(productData.requestBody.name);
    await editProductPage.inputTextByLabel('Name', `${productData.requestBody.name}-edited`);
    await editProductPage.clickButtonByLabel('Save');
    await editProductPage.verifyNotificationMessage('Product saved successfully!');
    await newProductPage.selectMenuByLabel('Products');
    await productsPage.onPage();
    await productsPage.searchProductByKeyword(productData.random.toString());
    await productsPage.viewProductByName(`${productData.requestBody.name}-edited`);
    expect(await editProductPage.getInputValueByLabel('Name')).toEqual(`${productData.requestBody.name}-edited`);
    expect(await editProductPage.getInputValueByLabel('SKU')).toEqual(`SKU-${productData.random}`);
    expect(await editProductPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await editProductPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await editProductPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await editProductPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${productData.random}`);
    expect(await editProductPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await editProductPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await editProductPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
    await editProductPage.deleteProductByApi();
});
import { expect } from '@playwright/test';
import createProductBody from '../../data/products/create-new-product-data.json';
import { adminTest } from '../../src/fixtures/admin-fixture';

adminTest('Verify edit product sucessful', async ({ ui }) => {
    let productData = await ui.newProductPage.createProductByApi(createProductBody);
    await ui.newProductPage.selectMenuByLabel('Products');
    await ui.productsPage.onPage();
    await ui.productsPage.searchProductByKeyword(productData.random.toString());
    await ui.productsPage.viewProductByName(productData.requestBody.name);
    await ui.editProductPage.oneEditPage(productData.requestBody.name);
    await ui.editProductPage.inputTextByLabel('Name', `${productData.requestBody.name}-edited`);
    await ui.editProductPage.clickButtonByLabel('Save');
    await ui.editProductPage.verifyNotificationMessage('Product saved successfully!');
    await ui.newProductPage.selectMenuByLabel('Products');
    await ui.productsPage.onPage();
    await ui.productsPage.searchProductByKeyword(productData.random.toString());
    await ui.productsPage.viewProductByName(`${productData.requestBody.name}-edited`);
    expect(await ui.editProductPage.getInputValueByLabel('Name')).toEqual(`${productData.requestBody.name}-edited`);
    expect(await ui.editProductPage.getInputValueByLabel('SKU')).toEqual(`SKU-${productData.random}`);
    expect(await ui.editProductPage.getInputValueByLabel('Price')).toEqual('200');
    expect(await ui.editProductPage.getInputValueByLabel('Weight')).toEqual('0.1');
    expect(await ui.editProductPage.getInputValueByLabel('Quantity')).toEqual('100');
    expect(await ui.editProductPage.getInputValueByLabel('Url key')).toEqual(`giay-bitis-${productData.random}`);
    expect(await ui.editProductPage.getInputValueByLabel('Meta title')).toEqual('Meta title');
    expect(await ui.editProductPage.getInputValueByLabel('Meta keywords')).toEqual('Meta keywords');
    expect(await ui.editProductPage.getInputValueByLabel('Meta description')).toEqual('Meta description');
    await ui.editProductPage.deleteProductByApi();
});
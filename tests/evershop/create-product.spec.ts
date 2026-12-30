import { adminTest } from '../../src/fixtures/admin-fixture';

adminTest('Verify create product sucessful 1', async ({ ui }) => {
    await ui.dashboardPage.selectMenuByLabel('New Product')
    await ui.newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await ui.newProductPage.inputTextByLabel('Name', productName);
    await ui.newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await ui.newProductPage.inputTextByLabel('Price', '200');
    await ui.newProductPage.inputTextByLabel('Weight', '0.1');
    await ui.newProductPage.inputTextByLabel('Quantity', '100');
    await ui.newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await ui.newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await ui.newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await ui.newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await ui.newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await ui.newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await ui.newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await ui.newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await ui.newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await ui.newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await ui.newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await ui.newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await ui.newProductPage.selectCategoryByLabel('Men');
    await ui.newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
    await ui.newProductPage.clickButtonByLabel('Save');
    await ui.newProductPage.verifyNotificationMessage('Product saved successfully!');
    await ui.newProductPage.selectMenuByLabel('Products');
    await ui.productsPage.onPage();
    await ui.productsPage.searchProductByKeyword(random.toString());
    await ui.productsPage.viewProductByName(productName);
    await ui.editProductPage.oneEditPage(productName);
    await ui.editProductPage.verifyValueOfField('Name', productName);
    await ui.editProductPage.verifyValueOfField('SKU', `SKU-${random}`);
    await ui.editProductPage.verifyValueOfField('Price', '200');
    await ui.editProductPage.verifyValueOfField('Weight', '0.1');
    await ui.editProductPage.verifyValueOfField('Quantity', '100');
    await ui.editProductPage.verifyValueOfField('Url key', `giay-bitis-${random}`);
    await ui.editProductPage.verifyValueOfField('Meta title', 'Meta title');
    await ui.editProductPage.verifyValueOfField('Meta keywords', 'Meta keywords');
    await ui.editProductPage.verifyValueOfField('Meta description', 'Meta description');
    await ui.editProductPage.deleteProductByApi();
});

adminTest('Verify create product sucessful 2', async ({ ui }) => {
    await ui.dashboardPage.selectMenuByLabel('New Product')
    await ui.newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await ui.newProductPage.inputTextByLabel('Name', productName);
    await ui.newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await ui.newProductPage.inputTextByLabel('Price', '200');
    await ui.newProductPage.inputTextByLabel('Weight', '0.1');
    await ui.newProductPage.inputTextByLabel('Quantity', '100');
    await ui.newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await ui.newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await ui.newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await ui.newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await ui.newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await ui.newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await ui.newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await ui.newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await ui.newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await ui.newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await ui.newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await ui.newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await ui.newProductPage.selectCategoryByLabel('Men');
    await ui.newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');
    await ui.newProductPage.clickButtonByLabel('Save');
    await ui.newProductPage.verifyNotificationMessage('Product saved successfully!');
    await ui.newProductPage.selectMenuByLabel('Products');
    await ui.productsPage.onPage();
    await ui.productsPage.searchProductByKeyword(random.toString());
    await ui.productsPage.viewProductByName(productName);
    await ui.editProductPage.oneEditPage(productName);
    await ui.editProductPage.verifyValueOfField('Name', productName);
    await ui.editProductPage.verifyValueOfField('SKU', `SKU-${random}`);
    await ui.editProductPage.verifyValueOfField('Price', '200');
    await ui.editProductPage.verifyValueOfField('Weight', '0.1');
    await ui.editProductPage.verifyValueOfField('Quantity', '100');
    await ui.editProductPage.verifyValueOfField('Url key', `giay-bitis-${random}`);
    await ui.editProductPage.verifyValueOfField('Meta title', 'Meta title');
    await ui.editProductPage.verifyValueOfField('Meta keywords', 'Meta keywords');
    await ui.editProductPage.verifyValueOfField('Meta description', 'Meta description');
    await ui.editProductPage.deleteProductByApi();
});

adminTest('Verify create product failed by server error', async ({ ui }) => {
    await ui.dashboardPage.selectMenuByLabel('New Product')
    await ui.newProductPage.onPage();
    const random = new Date().getTime();
    let productName = `Giay Bitis - ${random}`;
    await ui.newProductPage.inputTextByLabel('Name', productName);
    await ui.newProductPage.inputTextByLabel('SKU', `SKU-${random}`);
    await ui.newProductPage.inputTextByLabel('Price', '200');
    await ui.newProductPage.inputTextByLabel('Weight', '0.1');
    await ui.newProductPage.inputTextByLabel('Quantity', '100');
    await ui.newProductPage.inputTextByLabel('Url key', `giay-bitis-${random}`);
    await ui.newProductPage.inputTextByLabel('Meta title', 'Meta title');
    await ui.newProductPage.inputTextByLabel('Meta keywords', 'Meta keywords');
    await ui.newProductPage.inputTextByLabel('Meta description', 'Meta description');
    await ui.newProductPage.selectRadioOptionByLabel('Status', 'Disabled');
    await ui.newProductPage.selectRadioOptionByLabel('Visibility', 'Not visible');
    await ui.newProductPage.selectRadioOptionByLabel('Manage stock?', 'No');
    await ui.newProductPage.selectRadioOptionByLabel('Stock availability', 'No');
    await ui.newProductPage.selectDropdownOptionByLabel('Tax class', 'Taxable Goods');
    await ui.newProductPage.selectDropdownOptionByLabel('Attribute group', 'Default');
    await ui.newProductPage.selectDropdownOptionByLabel('Color', 'Black');
    await ui.newProductPage.selectDropdownOptionByLabel('Size', 'XL');
    await ui.newProductPage.selectCategoryByLabel('Men');
    await ui.newProductPage.uploadFileByLabel('Media', 'data/imgs/bitis.webp');

    ui.page.route('**/api/products', async route => {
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

    await ui.newProductPage.clickButtonByLabel('Save');
    await ui.newProductPage.verifyNotificationMessage('Detailed error message describing what went wrong');
});
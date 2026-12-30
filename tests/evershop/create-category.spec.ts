import { adminTest } from '../../src/fixtures/admin-fixture';
import { generateUniqueSuffix, slugify } from '../../src/utils/test-data-utils';

adminTest('Verify create new category successfully', async ({ ui }) => {
    const uniqueSuffix = generateUniqueSuffix();
    const categoryName = `My category ${uniqueSuffix}`;
    const urlKey = slugify(`My url key ${uniqueSuffix}`);

    await ui.dashboardPage.selectMenuByLabel('Categories');
    await ui.categoriesPage.onPage();
    await ui.categoriesPage.clickLinkByLabel('New Category');
    await ui.newCategoryPage.onPage();
    await ui.newCategoryPage.inputTextByLabel('Name', categoryName);
    await ui.newCategoryPage.inputTextByLabel('Url key', urlKey);
    await ui.newCategoryPage.inputTextByLabel('Meta title', 'My Meta title');
    await ui.newCategoryPage.inputTextByLabel('Meta keywords', 'My Meta keywords');
    await ui.newCategoryPage.inputTextByLabel('Meta description', 'My Meta description');
    await ui.newCategoryPage.clickButtonByLabel('Save');
    await ui.newCategoryPage.verifyNotificationMessage('Category saved successfully!');
});

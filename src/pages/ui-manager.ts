import { Page } from "@playwright/test";
import { LoginPage } from "./login-page";
import { DashboardPage } from "./dashboard-page";
import { NewProductPage } from "./new-product-page";
import { EditProductPage } from "./edit-product-page";
import { ProductsPage } from "./products-page";
import { CategoriesPage } from "./categories-page";
import { NewCategoryPage } from "./new-category-page";

export class UiMaganer {
    page: Page;
    loginPage: LoginPage;
    dashboardPage: DashboardPage;
    newProductPage: NewProductPage;
    productsPage: ProductsPage;
    editProductPage: EditProductPage;
    categoriesPage: CategoriesPage;
    newCategoryPage: NewCategoryPage;
    constructor(page: Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.newProductPage = new NewProductPage(page);
        this.productsPage = new ProductsPage(page);
        this.editProductPage = new EditProductPage(page);
        this.categoriesPage = new CategoriesPage(page);
        this.newCategoryPage = new NewCategoryPage(page);
    }
}
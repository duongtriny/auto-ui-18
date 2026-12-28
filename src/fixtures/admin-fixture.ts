import test from "@playwright/test";
import { UiMaganer } from "../pages/ui-manager";
import { LOGIN_URL } from "../utils/constants-utils";

type AdminFixture = {
    ui: UiMaganer
}

export const adminTest = test.extend<AdminFixture>({
    ui: async ({ page }, use) => {
        let ui: UiMaganer;
        ui = new UiMaganer(page);
        await page.goto(LOGIN_URL);
        await ui.loginPage.onPage();
        await ui.loginPage.login();
        await ui.dashboardPage.onPage();
        await use(ui);
    }
})
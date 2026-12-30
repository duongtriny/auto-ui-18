# EverShop Playwright Project Knowledge

## Scope

- Repository: `auto-ui-18`
- Target application: EverShop admin
- Project type: Playwright UI/API automation
- Read scope: every non-ignored project file, with tests limited to `tests/evershop/`
- Ignored/generated directories were not read: `node_modules`, test-results, Playwright report, blob report, Playwright cache/auth, Allure report, and Allure results
- Relevant file count at the time of the category implementation: 34

## Project Purpose

This repository automates EverShop admin workflows, primarily login and product lifecycle behavior. Tests use Playwright in TypeScript, a page-object-model structure, Allure reporting, environment-specific configuration, and direct EverShop API calls for setup and cleanup.

## Runtime and Dependencies

- Playwright Test is the primary test framework.
- Allure Playwright collects test reports; `allure-js-commons` supplies named steps.
- dotenv loads environment configuration.
- `@types/node` provides Node.js typings.
- The lockfile contains 168 package entries.
- TypeScript configuration only adds Node types; no broader compiler strictness or module settings are configured.
- Playwright runs:
  - Chromium/Desktop Chrome only.
  - The `tests` directory as test root.
  - Sequential test files by default (`fullyParallel: false`).
  - Two local workers or one CI worker.
  - Retries only in CI.
  - Trace on first retry and screenshots on failure.
- `test:local` runs `tests/evershop/login.spec.ts`.
- `test:stg` sets `TEST_ENV=stg` and runs the same login spec.
- The Allure script generates a single-file Awesome report.

## Application Environment

`docker-compose.yml` runs EverShop 1.2.2 and PostgreSQL 16:

- EverShop app port: `3000`
- PostgreSQL port: `5432`
- EverShop database service: `database`
- Database credentials are configured in Compose.
- A persistent `postgres-data` volume stores database state.
- Both services share the `MyEverShop` bridge network.

Environment files configure a test admin account and target:

- Local: `http://localhost:3000`
- Staging: `http://localhost:3001`
- The login URL is `<HOST>:<PORT>/admin/login`.
- Product API URLs are derived from the configured host and port.

The checked-in environment files contain test credentials and should be treated as sensitive configuration rather than published as reusable secrets.

## Architecture

### Page objects

- `LoginPage`: opens the admin login form and fills/signs in.
- `DashboardPage`: verifies the dashboard through "Sale Statistics".
- `NewProductPage`: creates products through UI/API and selects categories.
- `ProductsPage`: verifies the products page, searches, and opens products.
- `EditProductPage`: verifies/editables product details and deletes products by API.
- `CategoriesPage`: verifies the categories list page.
- `NewCategoryPage`: verifies the new-category form page.
- `CommonPage`: shared label-based input, button, radio, dropdown, file upload, notification, cookie, and field-verification helpers.
- `UiMaganer`: central manager that constructs all page objects from a Playwright page.
- `AdminFixture`: logs in before each test and provides a configured `ui` object.

Category automation reuses the shared label helpers and adds a generic `clickLinkByLabel` helper for EverShop navigation links. Unique test values are produced with `generateUniqueSuffix`; URL keys are normalized with `slugify`.

### Shared constants

`constants-utils.ts` derives:

- `BASE_URL`
- `LOGIN_URL`
- `CREATE_PRODUCT_API`
- Admin username/password

The derived values depend on environment variables loaded by Playwright configuration.

## Test Coverage

### Login

`tests/evershop/login.spec.ts` validates:

- Admin login form visibility.
- Email/password entry.
- Sign-in action.
- Dashboard visibility.

### Product creation

`tests/evershop/create-product.spec.ts` contains three scenarios:

- Successful product creation and edit-page verification for two repeated flows.
- Server-error handling where the product API is intercepted and returns HTTP 500.
- UI field entry for name, SKU, price, weight, quantity, URL key, metadata, status, visibility, stock settings, tax, attribute group, color, size, category, and media.
- Successful flows search for the created product and delete it through the API.
- The failure scenario asserts the mocked server error notification.

### Product editing

`tests/evershop/edit-product.spec.ts`:

- Creates a product through `POST /api/products`.
- Searches for it and opens its edit page.
- Changes its name.
- Saves and verifies the update.
- Searches again for the edited product.
- Deletes the product through the API.

### Category creation

`tests/evershop/create-category.spec.ts` validates creation of a category through the admin UI:

- Navigates from the dashboard to Categories.
- Opens the New Category form.
- Generates a unique category name and URL key.
- Fills name, URL key, and SEO metadata fields.
- Saves the category.
- Verifies `Category saved successfully!`.

## Category Automation Support

- `src/pages/categories-page.ts` provides the categories-list page object.
- `src/pages/new-category-page.ts` provides the new-category form page object.
- `src/utils/test-data-utils.ts` provides generic unique suffix and URL-key slug generation helpers.
- `tests/evershop/create-category.spec.ts` implements the saved category creation test case.

## Data

- `data/imgs/bitis.webp`: product media used in UI creation tests.
- `data/imgs/iphone-18-pro-max.webp`: present as another non-ignored project asset, but not referenced by the EverShop tests read.
- `data/products/create-new-product-data.json`: API product fixture, with category/tax/attribute IDs and initial product values.
- `data/table/table-test-data.ts`: unrelated table/component expected data, not used by the EverShop tests.
- `.DS_Store` files are macOS metadata artifacts and are not application code.

## Test Design Characteristics

- Tests use XPath heavily for EverShop's label-based admin controls.
- Allure steps are wrapped around reusable interactions.
- Generated unique names/SKUs/URL keys use `Date.now()`.
- API setup and cleanup share browser cookies (`asid` and `sid`) to preserve admin session context.
- Product API requests are made with a new API request context.
- Cleanup is embedded in tests, but API responses and status codes are not consistently asserted.
- The fixture always performs login, so tests that use `adminTest` are not independent of login behavior.
- The login spec directly constructs `LoginPage` rather than using the shared fixture.

## Notable Risks and Maintenance Concerns

- `UiMaganer` is misspelled and would require broad call-site changes to rename.
- `createProductByApi` mutates the imported JSON fixture object.
- `createProductByApi` and `deleteProductByApi` do not check API response status.
- `deleteProductByApi` does not explicitly dispose its request context.
- `CommonPage.onPage()` is abstract but declared as `void`; implementations are asynchronous and return promises.
- Several locators depend on exact EverShop labels and DOM structure.
- No explicit base URL is configured in Playwright; URLs are composed from environment variables.
- Local and staging environment files both point to localhost on different ports.
- Credentials are checked into the repository.
- The test scripts only execute the login spec, not the product specs.
- Product test names contain spelling errors (`sucessful`, `raddio`, `oneEditPage`) but do not affect behavior.
- The API fixture contains a hard-coded historical timestamp in its name/SKU/URL key, although tests mutate these fields before use.
- Docker Compose database credentials are also checked in.

## File Inventory

The relevant non-ignored files in the project inventory are:

- `.gitignore`
- `.github/skills/evershop-playwright-tests/SKILL.md`
- `.vscode/mcp.json`
- `EVERSHOP_PROJECT_KNOWLEDGE.md`
- `docker-compose.yml`
- `package.json`
- `package-lock.json`
- `playwright.config.ts`
- `tsconfig.json`
- `src/fixtures/admin-fixture.ts`
- `src/pages/categories-page.ts`
- `src/pages/common-page.ts`
- `src/pages/dashboard-page.ts`
- `src/pages/edit-product-page.ts`
- `src/pages/login-page.ts`
- `src/pages/new-category-page.ts`
- `src/pages/new-product-page.ts`
- `src/pages/products-page.ts`
- `src/pages/ui-manager.ts`
- `src/utils/constants-utils.ts`
- `src/utils/test-data-utils.ts`
- `test-cases/new-category-test-cases.md`
- `tests/evershop/create-category.spec.ts`
- `tests/evershop/create-product.spec.ts`
- `tests/evershop/edit-product.spec.ts`
- `tests/evershop/login.spec.ts`
- `data/products/create-new-product-data.json`
- `data/table/table-test-data.ts`
- `data/imgs/bitis.webp`
- `data/imgs/iphone-18-pro-max.webp`
- `env/.env.local`
- `env/.env.stg`
- `.DS_Store`
- `data/.DS_Store`

---
name: evershop-playwright-tests
description: Implement and maintain Playwright UI/API automation tests for this EverShop admin project from supplied test-case files or direct automation requests. Use when adding EverShop login, dashboard, product, category, or admin tests, creating or updating page objects and fixtures, or debugging EverShop Playwright failures.
---

# EverShop Playwright Test Automation

Use this skill whenever working on EverShop automation in this repository.

## Test-case-file input mode

When the user supplies or references a test-case Markdown/file and asks for automation implementation:

1. Read the supplied test-case file completely.
2. Extract every test case, precondition, action, input, expected result, URL, credential reference, and cleanup requirement.
3. Ask for clarification only for genuinely missing or ambiguous behavior that prevents a safe implementation.
4. Inspect existing project coverage and reuse matching page objects/helpers before creating anything.
5. Implement a focused Playwright spec under `tests/evershop/`.
6. Use `adminTest` for authenticated admin workflows and direct page construction only when the scenario is login-specific or intentionally unauthenticated.
7. Add/update generic page-object methods and page objects when the workflow needs reusable interactions.
8. Generate unique volatile test data using shared utilities.
9. Preserve test-case wording in the test name or Allure step structure where practical.
10. Implement observable assertions for every expected result in the file.
11. Run the targeted spec and fix failures until it passes.
12. Update `EVERSHOP_PROJECT_KNOWLEDGE.md` for new pages, helpers, utilities, coverage, conventions, or risks.

When multiple test cases are in one file, create separate tests or a parameterized test only when setup and assertions are equivalent. Keep one test case's setup, cleanup, and failure isolated from another.

Do not silently omit steps or expected results. If a test case cannot be automated because the application, selectors, credentials, or environment are unavailable, report the blocker and implement the deterministic portions only.

## Test-case-to-code mapping

Map test-case elements as follows:

- Preconditions and login steps: fixture/setup or direct login-page setup.
- Navigation: existing page-object menu or navigation methods.
- Form entry: existing label-based shared helpers, or new generic page-object methods.
- Button/link actions: existing generic click helpers, or new semantic/generic helpers.
- Expected notifications: `verifyNotificationMessage` or an equivalent page-object assertion.
- Page visibility: page-object `onPage()` assertions.
- Persisted values: search/open the entity and verify fields with existing generic field helpers.
- Cleanup: API/UI cleanup tied to the generated resource identifier.

The generated spec should read as a direct implementation of the supplied steps, while low-level locators remain in page objects and reusable helpers.

## Required context

Before editing, read:

- `EVERSHOP_PROJECT_KNOWLEDGE.md`
- `playwright.config.ts`
- `src/utils/constants-utils.ts`
- Relevant page objects under `src/pages/`
- Relevant tests under `tests/evershop/`
- Relevant fixtures under `src/fixtures/`
- The supplied test-case file, when operating in test-case-file input mode

Refresh the knowledge file when implementation discoveries materially change architecture, environment, conventions, or test coverage.

## Project conventions

- Keep tests in `tests/evershop/`.
- Follow the existing page-object model.
- Keep reusable interactions in `src/pages/`; keep scenario orchestration in specs.
- Use `UiMaganer` and `adminTest` for authenticated admin workflows.
- Construct a page object directly only for tests that intentionally exercise login or do not need the fixture.
- Use environment-derived URLs/constants from `src/utils/constants-utils.ts`.
- Use Allure named steps for reusable UI/API actions where matching the existing project style.
- Prefer stable role/text-based locators, but preserve the project's existing label-based XPath helpers when EverShop's controls require them.
- Generate unique product names/SKUs/URL keys for independent test data.
- Clean up test-created products with the authenticated API or add equivalent cleanup.

## Workflow

1. Identify the EverShop workflow and existing coverage.
2. Inspect the relevant page objects and test before introducing helpers or locators.
3. Reuse an existing method first. Search `CommonPage`, relevant page objects, `UiMaganer`, and fixtures for an interaction that already supports the workflow.
4. If no suitable existing method exists, create a new reusable method rather than duplicating low-level logic in a spec.
5. For a new method, follow the locator rules below and keep the method generic enough for reuse.
6. Add or update the smallest page-object and test surfaces needed.
7. Use clear test names describing behavior and outcome.
8. Assert externally observable behavior:
   - visible page/field state
   - successful save/update notifications
   - persisted values after navigation or search
   - API status when API behavior is the behavior under test
9. Validate with the smallest targeted Playwright command.
10. Update `EVERSHOP_PROJECT_KNOWLEDGE.md` if the project architecture or conventions change.

## Locator and method rules

- Prefer reusable, generic methods over workflow-specific locators.
- Search existing methods before creating a new XPath or direct locator.
- Reuse existing label-based helpers for form controls when they fit:
  - `inputTextByLabel`
  - `selectRadioOptionByLabel`
  - `selectDropdownOptionByLabel`
  - `uploadFileByLabel`
  - `clickButtonByLabel`
- When a new generic XPath is required:
  - Parameterize values such as label, option, role, and text.
  - Normalize whitespace and use the smallest distinctive XPath needed.
  - Prefer semantic selectors (`getByRole`, `getByLabel`, `getByText`, `getByPlaceholder`) before XPath.
  - Use XPath for EverShop-specific control structures only when semantic locators cannot uniquely identify the element.
  - Avoid hard-coded test data, product names, indexes, or one-time selectors inside reusable methods.
  - Keep XPath in page objects or `CommonPage`, never inline in specs.
  - Escape dynamic values or use locator APIs that safely bind values; do not concatenate untrusted input into selectors.
- A new method must represent a reusable interaction or page behavior, not a single test's copied steps.
- A method should accept meaningful parameters for dynamic values and should not encode scenario-specific values.
- Keep API and UI mechanics in the appropriate page object/helper rather than in specs.

## Data generation rules

- Generate unique test data when isolation or repeatability requires it.
- Prefer a shared, generic data-generation utility over generating the same values independently in specs.
- Generate only the fields needed by the test and derive related fields from the same source value where practical.
- Use a test-run-safe unique value, preferably a timestamp plus a short counter/random suffix when parallel execution could collide.
- Keep generated values within application constraints: valid SKU, URL key, length, character set, and required format.
- Build URL keys by normalizing names or explicit prefixes, lowercasing, replacing unsupported characters, and avoiding spaces.
- Return generated data as a structured object so callers can assert and reuse every field consistently.
- Do not mutate shared/imported JSON fixtures. Clone the fixture before applying generated values.
- Keep fixed fixture values for stable environment assumptions and generate only volatile identifiers/names.
- Add cleanup using the same generated identifier or API resource ID.
- Avoid nondeterministic assertions that depend on the exact generated value; assert the expected prefix, format, or returned value.
- Do not put credentials or secrets in generated test data.

## Page object additions

When adding a page object:

- Extend `CommonPage` when it uses shared interactions.
- Constructor must accept and pass the Playwright `Page`.
- Implement `onPage()` and verify a distinctive page state.
- Keep selectors and low-level interactions inside the page object.
- Register the page object in `UiMaganer`.
- Avoid adding test assertions that belong only to a spec unless they are reusable page-state checks.

## API automation

- Derive API URLs from `BASE_URL`/constants rather than hard-coding hosts.
- Reuse browser cookies when API operations need the authenticated admin session.
- Check response status and useful response data.
- Dispose request contexts in helper methods that create them.
- Avoid mutating shared/imported fixture objects; clone request data before adding generated fields.
- Mock external failure only when testing error handling; keep happy paths against the configured EverShop app.

## Test data

- Prefer fixtures under `data/`.
- Keep generated values unique and deterministic enough for later search/assertion.
- Use exact test-owned cleanup, especially for products.
- Do not assume a category, attribute, tax class, or account exists unless it is established by the environment or fixture.

## Validation

Run only targeted tests during development, for example:

```bash
npx playwright test tests/evershop/login.spec.ts
npx playwright test tests/evershop/create-product.spec.ts
npx playwright test tests/evershop/edit-product.spec.ts
```

Use `TEST_ENV=stg` only for the staging environment and ensure the intended EverShop instance is running.

When changing shared helpers or fixture behavior, run all EverShop specs:

```bash
npx playwright test tests/evershop
```

---
name: test-automation-generator
description: Bootstrap and apply browser UI/API automation to a new project from supplied test-case files. Use when starting a new application automation repository or adapting reusable automation patterns to another project.
---

# Browser Test Automation Generator

Use this skill to build reusable browser UI/API automation in a target repository.

## Goal

Turn supplied test-case files into a maintainable automation project using:

- A supported browser test framework
- A page-object or equivalent abstraction
- Shared reusable helpers
- Environment-specific configuration
- Generic test-data generation
- API-assisted setup and cleanup when available
- Reporting required by the target project

Do not copy credentials, secrets, generated reports, private fixtures, or implementation details without authorization and verification against the target environment.

## Required inputs

Before implementation, obtain or discover:

- The supplied test-case files
- Target application URLs and environments
- Credential source or authentication approach
- Required browsers and devices
- Available API setup and cleanup
- Required reporters and artifacts
- Existing target-project conventions

Ask for clarification only when missing information prevents safe implementation.

## Bootstrap workflow

1. Inspect the target repository.
2. Identify package manager, language, test framework, TypeScript setup, test directories, and environment conventions.
3. Read every supplied test-case file completely.
4. Extract preconditions, URLs, authentication references, actions, inputs, expected results, and cleanup requirements.
5. Inspect existing automation and reuse matching abstractions before creating new ones.
6. Configure the test framework and language tooling if absent.
7. Create environment configuration without committing real secrets.
8. Use browser automation or an available browser tool to inspect the live application.
9. Identify stable semantic locators and application-specific DOM structures.
10. Implement reusable page objects/helpers and focused specs.
11. Run the smallest targeted tests and fix failures.
12. Document the generated architecture, required environment variables, and known limitations.

## Initial project structure

Adapt the structure to the target project. A typical layout is:

```text
src/
  fixtures/
  pages/
  utils/
tests/
data/
env/
test-cases/
```

Keep test-case documents separate from executable specs.

## Test-framework setup

For a new project:

- Use the target project's package manager.
- Install only dependencies required for browser testing, typing, environment loading, and reporting.
- Add scripts for targeted and full test execution.
- Configure required browser projects and devices.
- Load environment configuration by explicit environment selection.
- Configure traces/screenshots or equivalent diagnostics according to project policy.
- Configure the test directory and reporters.
- Avoid parallel execution until test data and cleanup are proven isolated.
- Do not add dependencies without updating the target project's dependency manifest.

## Environment and secrets

- Put environment-dependent values in environment files or a secret manager.
- Name variables for application host, port, authentication, and feature configuration.
- Ignore environment files containing real secrets.
- Commit non-secret templates only.
- Derive application and API URLs from shared configuration.
- Never print, log, or hard-code credentials in tests or generated documentation.

## Test-case-to-code mapping

Map test-case elements directly:

- Preconditions and authentication: fixtures or setup hooks
- Navigation: page-object methods
- Form entry: generic label/field helpers
- Button/link actions: semantic or generic helpers
- Expected notifications: notification assertions
- Page visibility: page-state assertions
- Persisted values: search/open the resource and verify fields
- Cleanup: API/UI cleanup tied to generated resource identifiers

The resulting spec should read like the supplied test-case steps while selectors and mechanics remain in reusable abstractions.

## Method reuse and creation rules

Before creating a method:

1. Search the target project for an existing reusable method.
2. Reuse existing methods for matching interactions.
3. If no suitable method exists, create one in a page object or shared helper.
4. Keep it generic and parameterized.
5. Do not duplicate low-level selectors or repeated interaction sequences in specs.

For a new generic method:

- Accept dynamic labels, options, text, URLs, values, and paths as parameters.
- Avoid test-case-specific names or constants.
- Return useful data when the method creates or resolves a resource.
- Keep API mechanics out of specs.
- Keep XPath or application-specific locators in page objects/shared helpers, never inline in specs.

## Locator rules

Select locators in this order:

1. Semantic role/name locators
2. Label locators
3. Text locators
4. Placeholder locators
5. Stable attributes or test IDs
6. Parameterized application-specific XPath/CSS only when required

For application-specific selectors:

- Use the smallest distinctive selector.
- Normalize whitespace.
- Parameterize dynamic values.
- Avoid hard-coded test data, indexes, and one-time selectors.
- Safely escape or bind dynamic values.

## Data generation rules

- Generate unique volatile data for independently runnable tests.
- Prefer a shared generic data utility.
- Use a test-run-safe suffix based on the target project's concurrency requirements.
- Derive related identifiers and fields from one source value.
- Normalize URL-like keys according to application constraints.
- Validate generated values against application constraints.
- Return structured generated data for assertion and cleanup.
- Clone fixtures before mutation.
- Keep stable environment assumptions in fixtures and generate only volatile values.
- Add cleanup using the same generated identifier/resource ID.
- Never generate or embed credentials.

## Page-object rules

- Extend or compose shared base abstractions for common interactions.
- Each page object owns that page's selectors and behaviors.
- Implement a distinctive page-state assertion.
- Expose workflows rather than raw selector collections.
- Register page objects in a central manager or fixture when useful.
- Keep test assertions focused on observable behavior.

## Test implementation rules

- Put specs in the target project's configured test directory.
- One test should represent one supplied test case unless parameterization is clearly safer.
- Preserve test-case intent in test names or reporting steps.
- Assert every supplied expected result.
- Use exact cleanup and avoid cross-test dependence.
- Do not silently skip unavailable steps.
- Report blockers when required application features or environment data are unavailable.

## Validation

Run the smallest targeted spec first:

```text
<target-package-manager> <target-test-command> <target-spec>
```

Run all application specs after shared helper or fixture changes.

If tests fail:

- Inspect trace, screenshot, console, and network evidence.
- Correct the root cause.
- Do not replace a failing assertion with a success-shaped fallback.

## Output

When applying this skill to a target project, provide:

- Added and updated files
- Test-case coverage
- Required environment variables
- Targeted validation result
- Remaining blockers or assumptions

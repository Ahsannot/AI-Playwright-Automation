# AI Playwright Automation

A JavaScript-only Playwright Test framework using the Page Object Model,
reusable fixtures, and synthetic test data.

## Requirements

- Node.js 20 or later
- npm
- Playwright's Chromium browser for the `chromium` project
- Google Chrome installed locally for the `chrome` project

## Setup

Install the project dependencies and Playwright's Chromium browser:

```bash
npm ci
npx playwright install chromium
```

The `chrome` project uses the installed branded Google Chrome browser. Playwright
does not install branded Chrome; install it separately if it is not already
available.

## Run tests

```bash
# Run all configured browser projects
npm test

# Run a single browser project
npm run test:chromium
npm run test:chrome

# List tests without running them
npm run test:list

# Open the latest HTML report
npm run report
```

The existing Playwright configuration saves HTML reports in
`playwright-report/` and test artifacts in `test-results/`.

## Code quality

```bash
npm run lint
npm run format:check

# Apply formatting to the framework files and README
npm run format
```

## Framework structure

```text
tests/
  framework-validation.spec.js  Framework and test-data checks
  playwrightlab/
    data-tables.spec.js       Data tables workflows
  registration-form.spec.js  Registration workflows
pages/
  BasePage.js                 Shared page base
  DataTablesPage.js           Data tables Page Object
  RegistrationFormPage.js     Registration form Page Object
fixtures/
  test-fixtures.js            Extended Playwright tests and Page Object fixtures
test-data/
  test-data-generator.js      Synthetic test IDs and user data
```

The framework validation, data tables, and registration form tests cover the
current project workflows. Add further feature-specific tests and Page Objects
as new workflows are introduced.

Tests can import `test` and `expect` from `fixtures/test-fixtures.js` and extend
`BasePage` for page-specific locators and actions. Keep business assertions in
the test files.

## Test execution and call flow

```text
npm test
  -> package.json runs Playwright Test
  -> playwright.config.js discovers tests and selects browser projects
  -> a spec requests its fixtures
  -> test-fixtures.js creates the requested Page Object with the built-in page
  -> the test calls Page Object methods
  -> Page Object locators find controls and perform actions
  -> the test uses expect() to verify the result
```

The built-in Playwright `page` fixture represents one browser tab. Custom
fixtures do not create another tab: they pass that same `page` to
`BasePage`, `DataTablesPage`, or `RegistrationFormPage`.

| Test file                                 | Fixture and Page Object methods used                                                        |
| ----------------------------------------- | ------------------------------------------------------------------------------------------- |
| `tests/registration-form.spec.js`         | `registrationFormPage`; registration, validation, reset, and password-visibility methods    |
| `tests/playwrightlab/data-tables.spec.js` | `dataTablesPage`; search, filter, sort, pagination, edit, delete, and table-reading methods |
| `tests/framework-validation.spec.js`      | `basePage` and the synthetic-data generator functions                                       |

### Locator and action map

`RegistrationFormPage` uses `getByLabel()` for form fields,
`getByRole()` for buttons, and `getByTestId()` for form feedback. Its
`completeRegistration()` method calls `fillRequiredFields()`, then fills
provided optional values, checks skills and terms, and is called by the valid
and boundary registration tests. `submit()`, `reset()`,
`togglePasswordVisibility()`, and `isEmailValid()` are called by their matching
registration scenarios.

`DataTablesPage` keeps table, pagination, dialog, and editable-cell locators.
Its methods are called by the corresponding scenarios in
`tests/playwrightlab/data-tables.spec.js`; for example, the search tests call
`searchUsers()` and then read visible values, while the pagination test calls
`setRowsPerPage()`, `goToNextPage()`, and the disabled-state getters.

### Commenting and call-site convention

Maintain English comments in the JavaScript test framework:

- Explain what each Page Object locator identifies and which methods or tests use it.
- Explain what each Page Object method does and name its test or method callers.
- Explain what each custom fixture creates and which spec requests it.
- Add a short note to each test describing its fixtures, main actions, and result it verifies.
- Document helper functions, generated object fields, configuration groups, and CI steps where their purpose is not obvious.
- Keep comments accurate when a method or locator is renamed or reused; do not comment on generated reports or dependencies.

JSON files cannot contain comments, so document their purpose and command behavior
here rather than inserting invalid JSON syntax.

## Synthetic test data

Data generators create unique values by default. Supply a fixed seed when a
scenario needs stable, reproducible values:

```js
import { createSyntheticUser } from '../test-data/test-data-generator.js';

const user = createSyntheticUser('login-valid-user');
```

Using the same seed returns the same synthetic user. Generated email addresses
use the reserved `example.test` domain.

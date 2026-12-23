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
  example.spec.js             Existing sample test
pages/
  BasePage.js                 Minimal base for feature-specific Page Objects
fixtures/
  test-fixtures.js            Extended Playwright test with a basePage fixture
test-data/
  test-data-generator.js      Unique synthetic test IDs and user data
```

Add feature-specific tests, Page Objects, and shared UI components as their
workflows and reusable UI patterns are identified.

Tests can import `test` and `expect` from `fixtures/test-fixtures.js` and extend
`BasePage` for page-specific locators and actions. Keep business assertions in
the test files.

## Synthetic test data

Data generators create unique values by default. Supply a fixed seed when a
scenario needs stable, reproducible values:

```js
import { createSyntheticUser } from '../test-data/test-data-generator.js';

const user = createSyntheticUser('login-valid-user');
```

Using the same seed returns the same synthetic user. Generated email addresses
use the reserved `example.test` domain.

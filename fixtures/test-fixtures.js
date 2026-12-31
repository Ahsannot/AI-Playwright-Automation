import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import { DataTablesPage } from '../pages/DataTablesPage.js';
import { RegistrationFormPage } from '../pages/RegistrationFormPage.js';
import { ShoppingPage } from '../pages/ShoppingPage.js';
import { ModalDialogsPage } from '../pages/ModalDialogsPage.js';

// Extend Playwright's built-in fixtures with Page Objects for tests to request by name.
export const test = base.extend({
  // Used by framework-validation.spec.js to verify the shared BasePage wrapper.
  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
  // Used by tests/playwrightlab/data-tables.spec.js; depends on Playwright's built-in page.
  dataTablesPage: async ({ page }, use) => {
    await use(new DataTablesPage(page));
  },
  // Used by tests/registration-form.spec.js; depends on Playwright's built-in page.
  registrationFormPage: async ({ page }, use) => {
    await use(new RegistrationFormPage(page));
  },
  // Used by tests/playwrightlab/shopping.spec.js; depends on Playwright's built-in page.
  shoppingPage: async ({ page }, use) => {
    await use(new ShoppingPage(page));
  },
  // Used by tests/playwrightlab/modal-dialogs.spec.js; depends on Playwright's built-in page.
  modalDialogsPage: async ({ page }, use) => {
    await use(new ModalDialogsPage(page));
  },
});

// Re-export Playwright's assertion API so specs can import test and expect together.
export { expect };

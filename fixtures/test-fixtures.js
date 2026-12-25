import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';
import { DataTablesPage } from '../pages/DataTablesPage.js';
import { RegistrationFormPage } from '../pages/RegistrationFormPage.js';

export const test = base.extend({
  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
  dataTablesPage: async ({ page }, use) => {
    await use(new DataTablesPage(page));
  },
  registrationFormPage: async ({ page }, use) => {
    await use(new RegistrationFormPage(page));
  },
});

export { expect };

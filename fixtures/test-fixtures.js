import { test as base, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage.js';

export const test = base.extend({
  basePage: async ({ page }, use) => {
    await use(new BasePage(page));
  },
});

export { expect };

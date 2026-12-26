// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // Playwright discovers spec files under this directory.
  testDir: './tests',

  // Keep tests in file order; CI forbids focused tests, retries failures, and uses one worker.
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Generate the HTML report after the run.
  reporter: 'html',

  // These options apply to every configured browser project.
  use: {
    trace: 'on',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure-and-retries',
    headless: false,
  },

  // Run discovered tests in bundled Chromium; the Chrome project is temporarily disabled below.
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    // {
    //   name: 'chrome',
    //   use: {
    //     ...devices['Desktop Chrome'],
    //     channel: 'chrome',
    //   },
    // },
  ],
});

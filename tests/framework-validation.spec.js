import { expect, test } from '../fixtures/test-fixtures.js';
import { createSyntheticUser, createUniqueTestId } from '../test-data/test-data-generator.js';

// Tests framework plumbing and data helpers without navigating to the practice application.
test.describe('Framework validation', () => {
  // Requests the basePage fixture and checks it wraps the same built-in page fixture.
  test('custom fixture exposes the current browser page through BasePage', async ({
    page,
    basePage,
  }) => {
    // Arrange: Playwright creates the page and the custom fixture creates BasePage.
    // Act: Use the page through the fixture-backed BasePage.
    await basePage.page.goto('about:blank');

    // Assert: BasePage retains the exact page instance provided by Playwright.
    expect(basePage.page).toBe(page);
    await expect(page).toHaveURL('about:blank');
  });

  // Calls both generators without seeds and checks their generated values differ.
  test('test-data generators produce distinct values by default', () => {
    // Arrange: No seed is supplied, so generators create fresh UUID-based values.
    // Act: Generate independent IDs and synthetic users.
    const firstId = createUniqueTestId();
    const secondId = createUniqueTestId();
    const firstUser = createSyntheticUser();
    const secondUser = createSyntheticUser();

    // Assert: Generated identifiers and user data do not collide.
    expect(firstId).not.toBe(secondId);
    expect(firstUser.id).not.toBe(secondUser.id);
    expect(firstUser.name).not.toBe(secondUser.name);
    expect(firstUser.email).not.toBe(secondUser.email);
  });

  // Calls both generators with fixed seeds and checks their results are reproducible.
  test('a fixed seed produces reproducible test data', () => {
    // Arrange: Use the same fixed seed and prefix for each generation.
    const seed = 'framework-validation-seed';

    // Act: Generate the user and test ID twice.
    const firstUser = createSyntheticUser(seed);
    const secondUser = createSyntheticUser(seed);
    const firstId = createUniqueTestId('case', seed);
    const secondId = createUniqueTestId('case', seed);

    // Assert: All generated values are stable for the supplied seed.
    expect(secondUser).toEqual(firstUser);
    expect(secondId).toBe(firstId);
  });
});

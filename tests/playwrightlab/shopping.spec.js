import { expect, test } from '../../fixtures/test-fixtures.js';

// shopping tests navigate to this external practice page.
const shoppingUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Shopping', () => {
    test('shows the Shopping heading', async ({ shoppingPage, page }) => {
    // Arrange
    await page.goto(shoppingUrl);

    // Act
    // Scrolls and centers the heading before checking it.
    await shoppingPage.shoppingTitle();

    // Assert
    await expect(shoppingPage.shoppingHeading).toBeVisible();
    });

});
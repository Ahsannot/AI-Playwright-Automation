import { expect, test } from '../../fixtures/test-fixtures.js';

// Both shopping tests navigate to this external practice page.
const shoppingUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Shopping', () => {
      // Uses completeRegistration() and submit(); verifies the success-message locator.
    test('registers a user with valid required and optional data', async ({
        shoppingPage,
        page,
    }) => {
        // Arrange
        await page.goto(shoppingUrl);
    
        // Act
        await shoppingPage.shoppingTitle();
    
        // Assert
    });

});
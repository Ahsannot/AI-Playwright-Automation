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

test.describe('Get Coupon', () => {
    test('shows the coupon', async ({ shoppingPage, page }) => {
    // Arrange
    await page.goto(shoppingUrl);

    // Act
    // Scrolls and centers the coupon before checking it.
    await shoppingPage.couponVisibility();
    const couponText = await shoppingPage.getCoupon();
    const couponCode = await shoppingPage.getCouponCode();

    // Assert
    await expect(shoppingPage.coupon).toBeVisible();
    await expect(shoppingPage.coupon).toBeVisible();
    expect(couponText).toBe('FIRST500 — ₹500 off on your first order');
    expect(couponCode).toBe('FIRST500');
    });

});

test.describe('Get Product Names', () => {
    test('shows the product names', async ({ shoppingPage, page }) => {
    // Arrange
    await page.goto(shoppingUrl);

    const productNames = await shoppingPage.getProductNames();
    const selectedProduct = 'Seiko Presage Cocktail Time';

    // Assert
    await expect(productNames).toContain(selectedProduct);

    // Act
    await shoppingPage.addProductToCart(selectedProduct);

    // Assert cart state after the UI update.
    await expect(shoppingPage.shoppingCartContainer).toBeVisible();
    await expect(shoppingPage.shoppingCartCount).toHaveText('1');

    const cartItemNames = await shoppingPage.getShoppingCartItemNames();
    await expect(cartItemNames).toHaveLength(1);
    await expect(cartItemNames).toContain(selectedProduct);

    // Act
    await shoppingPage.clickCheckoutButton();
    });
});
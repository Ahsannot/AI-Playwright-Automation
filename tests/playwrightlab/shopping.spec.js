import { expect, test } from '../../fixtures/test-fixtures.js';

// shopping tests navigate to this external practice page.
const shoppingUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Shopping', () => {
    test('completes the Shopping workflow', async ({ shoppingPage, page }) => {
        // Arrange: Open the practice page and prepare the selected product and coupon data.
        await page.goto(shoppingUrl);
        const selectedProduct = 'Seiko Presage Cocktail Time';
        const expectedCouponText = 'FIRST500 — ₹500 off on your first order';
        const expectedCouponCode = 'FIRST500';

        // Act: Navigate to the Shopping section and collect its visible information.
        await shoppingPage.shoppingTitle();
        await shoppingPage.couponVisibility();
        const couponText = await shoppingPage.getCoupon();
        const couponCode = await shoppingPage.getCouponCode();
        const productNames = await shoppingPage.getProductNames();

        // Assert: Verify the Shopping heading, coupon, and selected product.
        await expect(shoppingPage.shoppingHeading).toBeVisible();
        await expect(shoppingPage.coupon).toBeVisible();
        expect(couponText).toBe(expectedCouponText);
        expect(couponCode).toBe(expectedCouponCode);
        await expect(productNames).toContain(selectedProduct);

        // Act: Add the selected product to the Shopping cart.
        await shoppingPage.addProductToCart(selectedProduct);

        // Assert: Verify the cart count and selected item.
        await expect(shoppingPage.shoppingCartContainer).toBeVisible();
        await expect(shoppingPage.shoppingCartCount).toHaveText('1');

        const cartItemNames = await shoppingPage.getShoppingCartItemNames();
        await expect(cartItemNames).toHaveLength(1);
        await expect(cartItemNames).toContain(selectedProduct);

        // Act: Continue to checkout after the cart behavior has been verified.
        await shoppingPage.clickCheckoutButton();
    });
});
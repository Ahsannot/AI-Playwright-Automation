import { expect, test } from '../../fixtures/test-fixtures.js';

// shopping tests navigate to this external practice page.
const shoppingUrl = 'https://playwrightlab.github.io/index.html';

test.describe('Shopping', () => {
    test('completes the Shopping workflow', async ({ shoppingPage, page }) => {
        // Arrange: Open the practice page and prepare product and coupon data.
        await page.goto(shoppingUrl);
        const selectedProducts = [
            'Triumph Speed Triple 1200',
            'Seiko Presage Cocktail Time',
        ];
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
        for (const selectedProduct of selectedProducts) {
            await expect(productNames).toContain(selectedProduct);
        }

        // Act: Add both selected products to the Shopping cart.
        for (const selectedProduct of selectedProducts) {
            await shoppingPage.addProductToCart(selectedProduct);
        }

        // Assert: Verify the cart count and both selected items.
        await expect(shoppingPage.shoppingCartContainer).toBeVisible();
        await expect(shoppingPage.shoppingCartCount).toHaveText(
            String(selectedProducts.length),
        );

        const cartItemNames = await shoppingPage.getShoppingCartItemNames();
        await expect(cartItemNames).toHaveLength(selectedProducts.length);
        for (const selectedProduct of selectedProducts) {
            await expect(cartItemNames).toContain(selectedProduct);
        }

        // Act: Apply the extracted coupon code.
        await shoppingPage.applyCoupon(couponCode);

        // Assert: Verify coupon feedback and discount.
        await expect(shoppingPage.couponMessage).toHaveText(
            'Coupon "FIRST500" applied! ₹500 off',
        );
        await expect(shoppingPage.discount).toHaveText('-₹500');

        // Act: Continue to checkout after cart and coupon behavior are verified.
        await shoppingPage.clickCheckoutButton();
    });
});
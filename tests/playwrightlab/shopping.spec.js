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

    // Act
    // Scrolls and centers the coupon before checking it.
    const productNames = await shoppingPage.getProductNames();
    const selectedProduct = 'Seiko Presage Cocktail Time';

    // Assert
    await expect(productNames).toContain(selectedProduct);
    await shoppingPage.addProductToCart(selectedProduct);
    console.log('selectedProduct:' +selectedProduct+ 'Product added to cart successfully.');

    });

    test.describe('Shopping Cart', () => {
    test('shows the shopping cart', async ({ shoppingPage, page }) => {
    // Arrange
    await page.goto(shoppingUrl);

    // Act
    // Scrolls and centers the shopping cart before checking it.
    await shoppingPage.shoppingCartVisibility();
    const cartCount = await shoppingPage.getShoppingCartCount();
    const cartItems = await shoppingPage.shoppingCartItems();
    const cartItemNames = await shoppingPage.getCartItemsCount();
    const totalAddedProduct = cartItemNames.length;
    // Assert
    await expect(shoppingPage.shoppingCartContainer).toBeVisible();
    await expect(cartCount).toBe('1');
    await expect(cartItems).toHaveLength(1);
    await expect(totalAddedProduct).toBe(1);
    console.log('Total products added to cart: ' + totalAddedProduct);
    console.log('Cart item names: ' + cartItemNames.join(', '));
    await shoppingPage.clickCheckoutButton();
    console.log('Clicked on Proceed to Checkout button successfully.');
    });
    });
});
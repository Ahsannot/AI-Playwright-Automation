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
        const shippingAddress = {
            fullName: 'John Doe',
            address: '123 Main Street, Apt 4B',
            city: 'Mumbai',
            pincode: '400001',
            phone: '+91 98765 43210',
        };
        const cardPayment = {
            cardNumber: '4111 1111 1111 1111',
            expiry: '12/30',
            cvv: '123',
        };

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

        // Assert: Verify the checkout modal and shipping-address step.
        await expect(shoppingPage.checkoutOverlay).toBeVisible();
        await expect(shoppingPage.checkoutModal).toBeVisible();
        await expect(shoppingPage.checkoutAddressStep).toBeVisible();

        // Act: Fill all shipping-address inputs.
        await shoppingPage.fillShippingAddress(shippingAddress);

        // Assert: Verify every entered shipping-address value.
        await expect(shoppingPage.fullNameInput).toHaveValue(shippingAddress.fullName);
        await expect(shoppingPage.addressInput).toHaveValue(shippingAddress.address);
        await expect(shoppingPage.cityInput).toHaveValue(shippingAddress.city);
        await expect(shoppingPage.pincodeInput).toHaveValue(shippingAddress.pincode);
        await expect(shoppingPage.phoneInput).toHaveValue(shippingAddress.phone);

        // Act: Continue to the payment step.
        await shoppingPage.continueToPayment();

        // Assert: Verify the card payment step and default payment method.
        await expect(shoppingPage.paymentStep).toBeVisible();
        await expect(shoppingPage.cardPaymentOption.locator('input')).toBeChecked();
        await expect(shoppingPage.cardFields).toBeVisible();

        // Act: Fill the card payment details.
        await shoppingPage.fillCardPayment(cardPayment);

        // Assert: Verify all card payment values.
        await expect(shoppingPage.cardNumberInput).toHaveValue(cardPayment.cardNumber);
        await expect(shoppingPage.cardExpiryInput).toHaveValue(cardPayment.expiry);
        await expect(shoppingPage.cardCvvInput).toHaveValue(cardPayment.cvv);

        // Act: Place the order.
        await shoppingPage.placeOrder();

        // Assert: Verify the dynamic order confirmation.
        await expect(shoppingPage.confirmationStep).toBeVisible();
        await expect(shoppingPage.confirmationHeading).toBeVisible();

        const orderId = await shoppingPage.getOrderId();
        expect(orderId).toMatch(/^ORD-[A-Z0-9]+$/);

        // Act: Return to Shopping.
        await shoppingPage.continueShopping();

        // Assert: Verify the confirmation modal is closed.
        await expect(shoppingPage.confirmationStep).toBeHidden();
    });
});
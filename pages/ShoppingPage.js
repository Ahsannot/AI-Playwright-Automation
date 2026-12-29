import { BasePage } from './BasePage.js';
// Encapsulate shopping locators and actions used by shopping.spec.js.
export class ShoppingPage extends BasePage {

  // Build Shopping cart locators from the browser tab supplied by the shoppingPage fixture.
constructor(page) {

    // Store the fixture-provided browser tab on the shared BasePage parent.
    super(page);

    // --------------------Locators------------------------

    // Root locator used to scope all locators below.
    this.shoppingHeading = page.getByRole('heading', {
        name: 'Shopping',
        level: 2,
        exact: true,
    });

    // Coupon locator used to verify visibility and text.
    this.coupon = page.getByTestId('coupon-chip-FIRST500');

    // Coupon code locator used to verify the coupon code text.
    this.couponCode = this.coupon.locator('.coupon-code');

    // Get Shopping products container; used to scope product cards.
    this.productsContainer = page.getByTestId('shop-products');

    // Get all product cards in the Shop Products list
    this.productCards = this.productsContainer.getByTestId(/^product-/);

    // Get Shopping cart container; used to scope cart items.
    this.shoppingCartContainer = page.getByTestId('shop-cart-panel');

    // Get the Shopping cart item count badge in the Shopping cart header
    this.shoppingCartCount = this.shoppingCartContainer.getByTestId('shop-cart-count');

    // Get dynamically rendered Shopping cart items; each item has a cart-item-* test ID.
    this.shoppingCartItems = this.shoppingCartContainer.getByTestId(/^cart-item-/);

    // Coupon input, apply action, and application feedback inside the Shopping cart.
    this.couponInput = this.shoppingCartContainer.getByTestId('shop-coupon-input');
    this.applyCouponButton = this.shoppingCartContainer.getByTestId('shop-apply-coupon');
    this.couponMessage = this.shoppingCartContainer.getByTestId('shop-coupon-msg');
    this.discount = this.shoppingCartContainer.getByTestId('shop-discount');
    this.total = this.shoppingCartContainer.getByTestId('shop-total');
    
    // Get the Checkout button in the Shopping cart list
    this.CheckoutButton = this.shoppingCartContainer.getByTestId('shop-checkout-btn');

    // Get the Checkout overlay and modal that appear after clicking the Checkout button
    this.checkoutOverlay = page.getByTestId('shop-checkout-overlay');

    // Get the Checkout modal that appears after clicking the Checkout button
    this.checkoutModal = page.getByTestId('shop-checkout-modal');

    // Shipping-address step locators in the Shopping checkout modal.
    this.checkoutModal = page.getByTestId('shop-checkout-modal');
    this.checkoutAddressStep = page.getByTestId('shop-step-address');
    this.fullNameInput = page.getByTestId('shop-fullname');
    this.addressInput = page.getByTestId('shop-address');
    this.cityInput = page.getByTestId('shop-city');
    this.pincodeInput = page.getByTestId('shop-pincode');
    this.phoneInput = page.getByTestId('shop-phone');
    this.continueToPaymentButton = page.getByTestId('shop-to-payment');
    
    // Payment-step locators in the Shopping checkout modal.
    this.paymentStep = page.getByTestId('shop-step-payment');
    this.cardPaymentOption = page.getByTestId('pay-option-card');
    this.upiPaymentOption = page.getByTestId('pay-option-upi');
    this.codPaymentOption = page.getByTestId('pay-option-cod');
    this.cardFields = page.getByTestId('shop-card-fields');
    this.cardNumberInput = page.getByTestId('shop-card-number');
    this.cardExpiryInput = page.getByTestId('shop-card-expiry');
    this.cardCvvInput = page.getByTestId('shop-card-cvv');
    this.upiField = page.getByTestId('shop-upi-field');
    this.upiIdInput = page.getByTestId('shop-upi-id');
    this.backToAddressButton = page.getByTestId('shop-back-address');
    this.placeOrderButton = page.getByTestId('shop-place-order');

    // Order-confirmation locators in the Shopping checkout modal.
    this.confirmationStep = page.getByTestId('shop-step-confirmation');
    this.confirmationHeading = this.confirmationStep.getByRole('heading', {
        name: 'Order Placed Successfully!',
        level: 4,
        exact: true,
    });
    this.orderId = page.getByTestId('shop-order-id');
    this.continueShoppingButton = page.getByTestId('shop-continue-shopping');
}



// --------------------Actions------------------------


// Shared helper called by form actions and tests before interacting with or inspecting elements.
    async center(locator) {
    await locator.scrollIntoViewIfNeeded();
    await locator.evaluate((element) => {
      // Center the element, then fail explicitly if it remains more than 80px from viewport center.
    element.scrollIntoView({ block: 'center', inline: 'center' });

    const rect = element.getBoundingClientRect();
    const elementCenter = rect.top + rect.height / 2;
    const viewportCenter = element.ownerDocument.defaultView.innerHeight / 2;
        if (Math.abs(elementCenter - viewportCenter) > 80) {
        throw new Error('Target element could not be centered in the viewport.');
            }
        });
    }

    // Shared input helper called by required/optional form methods and direct field tests.
    async fillField(locator, value) {
    await this.center(locator);
    await locator.fill(value);
    }

    // Shopping Title visibility; called by the Shopping scenario.
    async shoppingTitle() {
    await this.center(this.shoppingHeading);
    }

    // Coupon visibility; called by the Get Coupon scenario.
    async couponVisibility() {
    await this.center(this.coupon);
    }

    // Get Coupon code; called by the Get Coupon scenario.
    async getCoupon() {
    await this.center(this.coupon);
    return await this.coupon.textContent();
    }

    // Get Coupon code; called by the  getCouponCode scenario.
    async getCouponCode() {
    await this.center(this.couponCode);
    return (await this.couponCode.innerText()).trim();
    }

    // Get Product Names; called by the Get Product Names scenario.
    async getProductNames() {
    const headings = this.productCards.getByRole('heading', { level: 4 });
    return (await headings.allTextContents()).map((name) => name.trim());
    }

    // Add Product to Cart; called by the Add Product to Cart scenario.
    async addProductToCart(productName) {
    const productCard = this.productCards.filter({
        has: this.page.getByRole('heading', {
        name: productName,
        exact: true,
        }),
    });

    // Get the "Add to Cart" button within the product card and click it.
    const addToCartButton = productCard.getByRole('button', {
        name: 'Add to Cart',
        exact: true,
    });

    // Center the button in the viewport before clicking it to avoid potential click interception issues.
    await this.center(addToCartButton);
    await addToCartButton.click();
    }

    // Shopping Cart visibility; called by the Shopping Cart scenario.
    async shoppingCartVisibility() {
    await this.center(this.shoppingCartContainer);
    }
    // Get Shopping Cart Count; called by the Shopping Cart scenario.
    async getShoppingCartCount() {
    await this.center(this.shoppingCartCount);
    return (await this.shoppingCartCount.innerText()).trim();
    }

    // Get Shopping Cart Items; called by the Shopping Cart scenario.
    async getShoppingCartItemNames() {
    await this.center(this.shoppingCartItems.first());
    return (await this.shoppingCartItems
        .locator('.shop-cart-item-name')
        .allTextContents())
        .map((name) => name.trim());
    }

    // Apply a coupon code and wait for the cart to show its result.
    async applyCoupon(couponCode) {
    await this.center(this.couponInput);
    await this.couponInput.fill(couponCode);
    await this.center(this.applyCouponButton);
    await this.applyCouponButton.click();
    await this.couponMessage.waitFor({ state: 'visible' });
    }
    
    // Click Checkout Button; called by the Shopping Cart scenario.
    async clickCheckoutButton() {
    await this.center(this.CheckoutButton);
    await this.CheckoutButton.click();
    }

    // Fill the shipping-address step; the test controls the Continue to Payment action.
    async fillShippingAddress(shippingAddress) {
    await this.center(this.checkoutAddressStep);
    await this.fullNameInput.fill(shippingAddress.fullName);
    await this.addressInput.fill(shippingAddress.address);
    await this.cityInput.fill(shippingAddress.city);
    await this.pincodeInput.fill(shippingAddress.pincode);
    await this.phoneInput.fill(shippingAddress.phone);
    }

    // Continue to the payment step after shipping-address validation.
    async continueToPayment() {
    await this.continueToPaymentButton.scrollIntoViewIfNeeded();
    await this.continueToPaymentButton.click();
    }

    async checkoutOverlayVisibility() {
    await this.center(this.checkoutOverlay);
    }

    async checkoutModalVisibility() {
    await this.center(this.checkoutModal);
    }

    // Select a payment method and expose only the fields for that method.
    async selectPaymentMethod(method) {
    const paymentOptions = {
        card: this.cardPaymentOption,
        upi: this.upiPaymentOption,
        cod: this.codPaymentOption,
    };

    const option = paymentOptions[method];
    if (!option) {
        throw new Error(`Unsupported payment method: ${method}`);
    }

    await option.locator('input[type="radio"]').check();
    }

    // Fill reusable card-payment details in the payment step.
    async fillCardPayment(cardPayment) {
    await this.center(this.cardNumberInput);
    await this.cardNumberInput.fill(cardPayment.cardNumber);
    await this.cardExpiryInput.fill(cardPayment.expiry);
    await this.cardCvvInput.fill(cardPayment.cvv);
    }

    // Fill the UPI payment details when UPI is selected.
    async fillUpiPayment(upiId) {
    await this.center(this.upiIdInput);
    await this.upiIdInput.fill(upiId);
    }

    // Return to the shipping-address step.
    async backToAddress() {
    await this.center(this.backToAddressButton);
    await this.backToAddressButton.click();
    }

    // Place the order after payment details are verified.
    async placeOrder() {
    await this.placeOrderButton.scrollIntoViewIfNeeded();
    await this.placeOrderButton.click();
    await this.confirmationStep.waitFor({ state: 'visible' });
    }

    // Read the dynamically generated order ID from the confirmation step.
    async getOrderId() {
    await this.center(this.orderId);
    const confirmationText = (await this.orderId.innerText()).trim();
    const orderId = confirmationText.match(/ORD-[A-Z0-9]+/);

    if (!orderId) {
        throw new Error(`Invalid order confirmation text: ${confirmationText}`);
    }

    return orderId[0];
    }

    // Close the confirmation step and return to Shopping.
    async continueShopping() {
    await this.continueShoppingButton.scrollIntoViewIfNeeded();
    await this.continueShoppingButton.click();
    await this.confirmationStep.waitFor({ state: 'hidden' });
    }
}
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
}
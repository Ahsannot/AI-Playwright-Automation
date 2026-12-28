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

}
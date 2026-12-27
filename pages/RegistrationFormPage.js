import { BasePage } from './BasePage.js';

// Encapsulate registration-form locators and actions used by registration-form.spec.js.
export class RegistrationFormPage extends BasePage {

  // Build form locators from the browser tab supplied by the registrationFormPage fixture.
  constructor(page) {

    // Store the fixture-provided browser tab on the shared BasePage parent.
    super(page);

    // Root locator used to scope all form-control locators below.
    this.form = page.getByTestId('registration-form');

    // Name input used by fillRequiredFields() and the name-boundary tests.
    this.fullNameInput = this.form.getByLabel('Full Name *');

    // Email input used by fillRequiredFields(), reset, and email-validation tests.
    this.emailInput = this.form.getByLabel('Email Address *');

    // Password input used by fillRequiredFields(), reset, and password-visibility tests.
    this.passwordInput = this.form.getByLabel('Password *');

    // Optional phone input filled by completeRegistration() when phone data is supplied.
    this.phoneInput = this.form.getByLabel('Phone Number');

    // Optional birth-date input filled by completeRegistration() when a date is supplied.
    this.dateOfBirthInput = this.form.getByLabel('Date of Birth');

    // Optional country dropdown selected by completeRegistration() when a country is supplied.
    this.countrySelect = this.form.getByLabel('Country');

    // Optional biography input filled by completeRegistration() when bio data is supplied.
    this.bioInput = this.form.getByLabel('Bio');

    // Terms checkbox checked by completeRegistration() and inspected by validation/reset tests.
    this.termsCheckbox = this.form.getByLabel('I agree to the Terms & Conditions');

    // Password visibility control clicked by the password-visibility test.
    this.passwordVisibilityButton = this.form.getByRole('button', {
      name: 'Toggle password visibility',
    });

    // Submit control clicked by submit(); used throughout registration-form.spec.js.
    this.registerButton = this.form.getByRole('button', { name: 'Register' });

    // Reset control clicked by reset(); used by the reset scenario.
    this.resetButton = this.form.getByRole('button', { name: 'Reset' });

    // Name validation feedback asserted by the empty-required-fields test.
    this.nameError = page.getByTestId('error-fullname');

    // Email validation feedback asserted by the empty-required-fields test.
    this.emailError = page.getByTestId('error-email');

    // Password validation feedback asserted by empty and short-password tests.
    this.passwordError = page.getByTestId('error-password');

    // Terms validation feedback asserted by the empty-required-fields test.
    this.termsError = page.getByTestId('error-terms');
    
    // Success feedback asserted by valid and boundary registration tests.
    this.successMessage = page.getByTestId('form-success');
  }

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

  // Shared checkbox/radio helper called by completeRegistration() and validation setup.
  async check(locator) {
    await this.center(locator);
    await locator.check();
  }

  // Shared dropdown helper called by completeRegistration() for the country field.
  async selectOption(locator, label) {
    await this.center(locator);
    await locator.selectOption({ label });
  }

  // Fill the three required fields; called by completeRegistration() and negative tests.
  async fillRequiredFields({ name, email, password }) {
    await this.fillField(this.fullNameInput, name);
    await this.fillField(this.emailInput, email);
    await this.fillField(this.passwordInput, password);
  }

  // Orchestrate the full form flow; called by valid and boundary registration tests.
  async completeRegistration({
    name,
    email,
    password,
    phone,
    dateOfBirth,
    country,
    gender,
    skills,
    bio,
  }) {
    await this.fillRequiredFields({ name, email, password });

    if (phone) {
      await this.fillField(this.phoneInput, phone);
    }

    if (dateOfBirth) {
      await this.fillField(this.dateOfBirthInput, dateOfBirth);
    }

    if (country) {
      await this.selectOption(this.countrySelect, country);
    }

    if (gender) {
      await this.check(this.form.getByLabel(gender));
    }

    // Check each supplied skill; use an empty list when the caller provides none.
    for (const skill of skills || []) {
      await this.check(this.form.getByLabel(skill));
    }

    if (bio) {
      await this.fillField(this.bioInput, bio);
    }

    // Accept the required terms checkbox as part of this form's completion flow.
    await this.check(this.termsCheckbox);
  }

  // Submit the form; called by registration-form.spec.js after setup or for validation.
  async submit() {
    await this.center(this.registerButton);
    await this.registerButton.click();
  }

  // Reset entered form values; called by the reset scenario in registration-form.spec.js.
  async reset() {
    await this.center(this.resetButton);
    await this.resetButton.click();
  }

  // Toggle password visibility; called by the password-visibility scenario.
  async togglePasswordVisibility() {
    await this.center(this.passwordVisibilityButton);
    await this.passwordVisibilityButton.click();
  }

  // Read native browser email validity; called by the malformed-email test.
  async isEmailValid() {
    await this.center(this.emailInput);
    return this.emailInput.evaluate((element) => element.validity.valid);
  }
}

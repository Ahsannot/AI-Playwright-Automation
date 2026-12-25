import { BasePage } from './BasePage.js';

export class RegistrationFormPage extends BasePage {
  constructor(page) {
    super(page);

    this.form = page.getByTestId('registration-form');
    this.fullNameInput = this.form.getByLabel('Full Name *');
    this.emailInput = this.form.getByLabel('Email Address *');
    this.passwordInput = this.form.getByLabel('Password *');
    this.phoneInput = this.form.getByLabel('Phone Number');
    this.dateOfBirthInput = this.form.getByLabel('Date of Birth');
    this.countrySelect = this.form.getByLabel('Country');
    this.bioInput = this.form.getByLabel('Bio');
    this.termsCheckbox = this.form.getByLabel('I agree to the Terms & Conditions');

    this.passwordVisibilityButton = this.form.getByRole('button', {
      name: 'Toggle password visibility',
    });
    this.registerButton = this.form.getByRole('button', { name: 'Register' });
    this.resetButton = this.form.getByRole('button', { name: 'Reset' });

    this.nameError = page.getByTestId('error-fullname');
    this.emailError = page.getByTestId('error-email');
    this.passwordError = page.getByTestId('error-password');
    this.termsError = page.getByTestId('error-terms');
    this.successMessage = page.getByTestId('form-success');
  }

  async center(locator) {
    await locator.scrollIntoViewIfNeeded();
    await locator.evaluate((element) => {
      // Visibility alone does not ensure the viewport-centering requirement.
      element.scrollIntoView({ block: 'center', inline: 'center' });

      const rect = element.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = element.ownerDocument.defaultView.innerHeight / 2;
      if (Math.abs(elementCenter - viewportCenter) > 80) {
        throw new Error('Target element could not be centered in the viewport.');
      }
    });
  }

  async fillField(locator, value) {
    await this.center(locator);
    await locator.fill(value);
  }

  async check(locator) {
    await this.center(locator);
    await locator.check();
  }

  async selectOption(locator, label) {
    await this.center(locator);
    await locator.selectOption({ label });
  }

  async fillRequiredFields({ name, email, password }) {
    await this.fillField(this.fullNameInput, name);
    await this.fillField(this.emailInput, email);
    await this.fillField(this.passwordInput, password);
  }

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

    for (const skill of skills || []) {
      await this.check(this.form.getByLabel(skill));
    }

    if (bio) {
      await this.fillField(this.bioInput, bio);
    }

    await this.check(this.termsCheckbox);
  }

  async submit() {
    await this.center(this.registerButton);
    await this.registerButton.click();
  }

  async reset() {
    await this.center(this.resetButton);
    await this.resetButton.click();
  }

  async togglePasswordVisibility() {
    await this.center(this.passwordVisibilityButton);
    await this.passwordVisibilityButton.click();
  }

  async isEmailValid() {
    await this.center(this.emailInput);
    return this.emailInput.evaluate((element) => element.validity.valid);
  }
}

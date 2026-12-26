import { BasePage } from './BasePage.js';

// Registration form ke locators aur user actions ko aik jagah rakhta hai.
export class RegistrationFormPage extends BasePage {
  constructor(page) {
    // Fixture se mila browser tab parent BasePage ko dete hain.
    super(page);

    // Fields ko form ke andar dhoondhte hain, taake locators isi form tak mehdood rahen.
    this.form = page.getByTestId('registration-form');
    this.fullNameInput = this.form.getByLabel('Full Name *');
    this.emailInput = this.form.getByLabel('Email Address *');
    this.passwordInput = this.form.getByLabel('Password *');
    this.phoneInput = this.form.getByLabel('Phone Number');
    this.dateOfBirthInput = this.form.getByLabel('Date of Birth');
    this.countrySelect = this.form.getByLabel('Country');
    this.bioInput = this.form.getByLabel('Bio');
    this.termsCheckbox = this.form.getByLabel('I agree to the Terms & Conditions');

    // Buttons ko unke accessible role aur naam se pehchante hain.
    this.passwordVisibilityButton = this.form.getByRole('button', {
      name: 'Toggle password visibility',
    });
    this.registerButton = this.form.getByRole('button', { name: 'Register' });
    this.resetButton = this.form.getByRole('button', { name: 'Reset' });

    // Validation aur success messages ko unke test ID se dhoondhte hain.
    this.nameError = page.getByTestId('error-fullname');
    this.emailError = page.getByTestId('error-email');
    this.passwordError = page.getByTestId('error-password');
    this.termsError = page.getByTestId('error-terms');
    this.successMessage = page.getByTestId('form-success');
  }

  async center(locator) {
    await locator.scrollIntoViewIfNeeded();
    await locator.evaluate((element) => {
      // Element ko viewport ke darmiyan la kar uski position verify karte hain.
      element.scrollIntoView({ block: 'center', inline: 'center' });

      const rect = element.getBoundingClientRect();
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = element.ownerDocument.defaultView.innerHeight / 2;
      if (Math.abs(elementCenter - viewportCenter) > 80) {
        throw new Error('Target element could not be centered in the viewport.');
      }
    });
  }

  // Kisi bhi input ko pehle center karke di hui value bharte hain.
  async fillField(locator, value) {
    await this.center(locator);
    await locator.fill(value);
  }

  // Checkbox ya radio option ko center karke select karte hain.
  async check(locator) {
    await this.center(locator);
    await locator.check();
  }

  // Dropdown mein visible label se option select karte hain.
  async selectOption(locator, label) {
    await this.center(locator);
    await locator.selectOption({ label });
  }

  // Registration ke woh teen fields bharte hain jo hamesha required hain.
  async fillRequiredFields({ name, email, password }) {
    await this.fillField(this.fullNameInput, name);
    await this.fillField(this.emailInput, email);
    await this.fillField(this.passwordInput, password);
  }

  // Required fields ke baad sirf woh optional fields bharte hain jinki value di gayi ho.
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

    // Skills na di gayi hon to khaali list use hoti hai aur loop skip ho jata hai.
    for (const skill of skills || []) {
      await this.check(this.form.getByLabel(skill));
    }

    if (bio) {
      await this.fillField(this.bioInput, bio);
    }

    // Is registration flow mein terms accept karna zaroori hai.
    await this.check(this.termsCheckbox);
  }

  // Register button click karke form submit karte hain.
  async submit() {
    await this.center(this.registerButton);
    await this.registerButton.click();
  }

  // Form ke entered values reset karte hain.
  async reset() {
    await this.center(this.resetButton);
    await this.resetButton.click();
  }

  // Password ki visibility toggle karte hain; password value nahi badalti.
  async togglePasswordVisibility() {
    await this.center(this.passwordVisibilityButton);
    await this.passwordVisibilityButton.click();
  }

  // Browser ki built-in email validation ka true/false result return karte hain.
  async isEmailValid() {
    await this.center(this.emailInput);
    return this.emailInput.evaluate((element) => element.validity.valid);
  }
}

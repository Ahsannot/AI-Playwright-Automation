import { expect, test } from '../fixtures/test-fixtures.js';
import { createSyntheticUser } from '../test-data/test-data-generator.js';

// Both registration tests navigate to this external practice page.
const registrationUrl = 'https://playwrightlab.github.io/index.html';

// Build common valid data, then let individual boundary tests replace selected values.
function createValidRegistration(overrides = {}) {
  return {
    // Generate related unique identity fields; remaining values are reusable test defaults.
    ...createSyntheticUser(),
    password: 'PlaywrightPass123',
    phone: '+1 (555) 010-1234',
    dateOfBirth: '1990-06-15',
    country: 'United States',
    gender: 'Female',
    skills: ['JavaScript', 'Python'],
    bio: 'Synthetic registration data for Playwright tests.',
    ...overrides,
  };
}

test.describe('Registration form', () => {
  // Uses completeRegistration() and submit(); verifies the success-message locator.
  test('registers a user with valid required and optional data', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);
    const registration = createValidRegistration();

    // Act
    await registrationFormPage.completeRegistration(registration);
    await registrationFormPage.submit();

    // Assert
    await registrationFormPage.center(registrationFormPage.successMessage);
    await expect(registrationFormPage.successMessage).toBeVisible();
  });

  // Uses submit() without filling fields; verifies each required-field error locator.
  test('shows validation messages when required fields are empty', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);

    // Act
    await registrationFormPage.submit();

    // Assert
    for (const [locator, message] of [
      [registrationFormPage.nameError, 'Name is required'],
      [registrationFormPage.emailError, 'Valid email is required'],
      [registrationFormPage.passwordError, 'Password must be at least 8 characters'],
      [registrationFormPage.termsError, 'You must accept the terms'],
    ]) {
      await registrationFormPage.center(locator);
      await expect(locator).toHaveText(message);
    }
  });

  // Uses fillRequiredFields(), check(), and submit(); verifies the short-password error.
  test('rejects a password shorter than eight characters', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);
    const user = createSyntheticUser();
    await registrationFormPage.fillRequiredFields({
      name: user.name,
      email: user.email,
      password: 'short7!',
    });
    await registrationFormPage.check(registrationFormPage.termsCheckbox);

    // Act
    await registrationFormPage.submit();

    // Assert
    await registrationFormPage.center(registrationFormPage.passwordError);
    await expect(registrationFormPage.passwordError).toHaveText(
      'Password must be at least 8 characters',
    );
  });

  // Overrides name/password, then verifies completeRegistration() is accepted by the form.
  test('accepts a 50-character name and the eight-character password minimum', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);
    const registration = createValidRegistration({
      name: 'A'.repeat(50),
      password: 'Passw0rd',
    });

    // Act
    await registrationFormPage.completeRegistration(registration);
    await registrationFormPage.submit();

    // Assert
    await registrationFormPage.center(registrationFormPage.successMessage);
    await expect(registrationFormPage.successMessage).toBeVisible();
  });

  // Uses fillField() directly; verifies the name input enforces its 50-character limit.
  test('truncates names longer than the 50-character limit', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);

    // Act
    await registrationFormPage.fillField(registrationFormPage.fullNameInput, 'A'.repeat(51));

    // Assert
    await registrationFormPage.center(registrationFormPage.fullNameInput);
    await expect(registrationFormPage.fullNameInput).toHaveValue('A'.repeat(50));
  });

  // Uses fillRequiredFields(), check(), and submit(); verifies the browser rejects malformed email.
  test('keeps malformed email addresses invalid', async ({ registrationFormPage, page }) => {
    // Arrange
    await page.goto(registrationUrl);
    const user = createSyntheticUser();
    await registrationFormPage.fillRequiredFields({
      name: user.name,
      email: 'not-an-email',
      password: 'PlaywrightPass123',
    });
    await registrationFormPage.check(registrationFormPage.termsCheckbox);

    // Act
    await registrationFormPage.submit();

    // Assert
    expect(await registrationFormPage.isEmailValid()).toBe(false);
  });

  // Uses fillRequiredFields(), check(), and reset(); verifies fields and checkbox are cleared.
  test('resets entered values', async ({ registrationFormPage, page }) => {
    // Arrange
    await page.goto(registrationUrl);
    const user = createSyntheticUser();
    await registrationFormPage.fillRequiredFields({
      name: user.name,
      email: user.email,
      password: 'PlaywrightPass123',
    });
    await registrationFormPage.check(registrationFormPage.termsCheckbox);

    // Act
    await registrationFormPage.reset();

    // Assert
    for (const locator of [
      registrationFormPage.fullNameInput,
      registrationFormPage.emailInput,
      registrationFormPage.passwordInput,
    ]) {
      await registrationFormPage.center(locator);
      await expect(locator).toHaveValue('');
    }

    await registrationFormPage.center(registrationFormPage.termsCheckbox);
    await expect(registrationFormPage.termsCheckbox).not.toBeChecked();
  });

  // Uses fillField() and togglePasswordVisibility(); verifies type changes but value stays fixed.
  test('toggles password visibility without changing the value', async ({
    registrationFormPage,
    page,
  }) => {
    // Arrange
    await page.goto(registrationUrl);
    await registrationFormPage.fillField(registrationFormPage.passwordInput, 'PlaywrightPass123');
    await registrationFormPage.center(registrationFormPage.passwordInput);
    await expect(registrationFormPage.passwordInput).toHaveAttribute('type', 'password');

    // Act
    await registrationFormPage.togglePasswordVisibility();

    // Assert
    await registrationFormPage.center(registrationFormPage.passwordInput);
    await expect(registrationFormPage.passwordInput).toHaveAttribute('type', 'text');
    await expect(registrationFormPage.passwordInput).toHaveValue('PlaywrightPass123');

    // Act
    await registrationFormPage.togglePasswordVisibility();

    // Assert
    await registrationFormPage.center(registrationFormPage.passwordInput);
    await expect(registrationFormPage.passwordInput).toHaveAttribute('type', 'password');
  });
});

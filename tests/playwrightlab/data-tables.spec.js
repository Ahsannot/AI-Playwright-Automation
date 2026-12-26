import { expect, test } from '../../fixtures/test-fixtures.js';
import { createSyntheticUser } from '../../test-data/test-data-generator.js';

// All data-table scenarios use the same external PlaywrightLab practice page.
const practiceArenaUrl = 'https://playwrightlab.github.io/index.html';

// Each test requests dataTablesPage from the fixture and asserts user-visible table behavior.
test.describe('PlayLab data tables', () => {
  // Calls getUserRecord(), searchUsers(), getVisibleUserColumnValues(), and getPaginationSummary().
  test('searches for a user by name', async ({ dataTablesPage, page }) => {
    // Arrange
    await page.goto(practiceArenaUrl);
    const expectedUser = await dataTablesPage.getUserRecord('1');

    // Act
    await dataTablesPage.searchUsers(expectedUser.name);

    // Assert
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).toEqual([expectedUser.name]);
    expect(await dataTablesPage.getPaginationSummary()).toBe('Showing 1-1 of 1 entries');
  });

  // Uses generated email data and verifies the table reports no matching record.
  test('shows an empty result for a generated user that is not in the table', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);
    const missingUser = createSyntheticUser();

    // Act
    await dataTablesPage.searchUsers(missingUser.email);

    // Assert
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).toEqual([]);
    expect(await dataTablesPage.getPaginationSummary()).toBe('Showing 1-0 of 0 entries');
  });

  // Calls filterUsersByRole() and checks every displayed role value.
  test('filters the user table by role', async ({ dataTablesPage, page }) => {
    // Arrange
    await page.goto(practiceArenaUrl);

    // Act
    await dataTablesPage.filterUsersByRole('admin');

    // Assert
    const roles = await dataTablesPage.getVisibleUserColumnValues(4);
    expect(roles).toHaveLength(5);
    expect(roles.every((role) => role === 'admin')).toBe(true);
  });

  // Calls setRowsPerPage() and sortUsersByName() to verify both sort directions.
  test('sorts all users by name in ascending and descending order', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);
    await dataTablesPage.setRowsPerPage(15);

    // Act and assert ascending order
    await dataTablesPage.sortUsersByName();
    const ascendingNames = await dataTablesPage.getVisibleUserColumnValues(2);
    expect(ascendingNames).toHaveLength(15);
    expect(ascendingNames).toEqual(
      [...ascendingNames].sort((left, right) => left.localeCompare(right)),
    );

    // Act and assert descending order
    await dataTablesPage.sortUsersByName();
    const descendingNames = await dataTablesPage.getVisibleUserColumnValues(2);
    expect(descendingNames).toEqual(
      [...descendingNames].sort((left, right) => right.localeCompare(left)),
    );
  });

  // Calls page-size/navigation methods and verifies row counts, summaries, and button states.
  test('handles page-size boundaries and navigation to the last page', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);

    // Act and assert the minimum configured page size
    await dataTablesPage.setRowsPerPage(5);
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).toHaveLength(5);
    expect(await dataTablesPage.getPaginationSummary()).toBe('Showing 1-5 of 15 entries');

    // Act and assert the final page at a ten-row page size
    await dataTablesPage.setRowsPerPage(10);
    await dataTablesPage.goToNextPage();

    // Assert
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).toHaveLength(5);
    expect(await dataTablesPage.getPaginationSummary()).toBe('Showing 11-15 of 15 entries');
    expect(await dataTablesPage.isPreviousPageDisabled()).toBe(false);
    expect(await dataTablesPage.isNextPageDisabled()).toBe(true);

    // Act and assert the maximum configured page size
    await dataTablesPage.setRowsPerPage(15);
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).toHaveLength(15);
    expect(await dataTablesPage.isPreviousPageDisabled()).toBe(true);
    expect(await dataTablesPage.isNextPageDisabled()).toBe(true);
  });

  // Calls getUserRecord() and openEditDialog(), then checks the dialog's field locators.
  test('opens the selected user in the edit dialog with its current values', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);
    const user = await dataTablesPage.getUserRecord('1');

    // Act
    await dataTablesPage.openEditDialog(user.id);

    // Assert
    await dataTablesPage.center(dataTablesPage.editNameInput);
    await expect(dataTablesPage.editNameInput).toHaveValue(user.name);
    await dataTablesPage.center(dataTablesPage.editEmailInput);
    await expect(dataTablesPage.editEmailInput).toHaveValue(user.email);
  });

  // Calls deleteUser() and verifies the visible rows and summary reflect the deletion.
  test('deletes a user and updates the total row count', async ({ dataTablesPage, page }) => {
    // Arrange
    await page.goto(practiceArenaUrl);
    const user = await dataTablesPage.getUserRecord('1');

    // Act
    await dataTablesPage.deleteUser(user.id);

    // Assert the deleted record is absent and the total count changed
    expect(await dataTablesPage.getVisibleUserColumnValues(2)).not.toContain(user.name);
    expect(await dataTablesPage.getPaginationSummary()).toBe('Showing 1-5 of 14 entries');
  });

  // Calls the inline price editor and its getters to verify the calculated total.
  test('recalculates the inline row total after editing its price', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);

    // Act
    await dataTablesPage.editFirstProductPrice(2500);

    // Assert
    expect(await dataTablesPage.getFirstProductPrice()).toBe('2500');
    expect(await dataTablesPage.getFirstProductTotal()).toBe('$2,500');
  });

  // Calls the inline quantity editor and getters to verify the zero-quantity total.
  test('recalculates the inline row total for zero quantity', async ({ dataTablesPage, page }) => {
    // Arrange
    await page.goto(practiceArenaUrl);

    // Act
    await dataTablesPage.editFirstProductQuantity(0);

    // Assert
    expect(await dataTablesPage.getFirstProductQuantity()).toBe('0');
    expect(await dataTablesPage.getFirstProductTotal()).toBe('$0');
  });

  // Calls getDynamicFruitTableData() and checks the observed headers and row count.
  test('shows the dynamic fruit table with its observed columns and rows', async ({
    dataTablesPage,
    page,
  }) => {
    // Arrange
    await page.goto(practiceArenaUrl);

    // Act
    const tableData = await dataTablesPage.getDynamicFruitTableData();

    // Assert
    expect([...tableData.headers].sort()).toEqual(
      ['FRUIT', 'COLOR', 'WEIGHT (G)', 'STOCK', 'PRICE (₹/KG)', 'SEASON'].sort(),
    );
    expect(tableData.rows).toHaveLength(5);
  });
});

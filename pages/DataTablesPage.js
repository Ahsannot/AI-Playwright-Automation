import { BasePage } from './BasePage.js';

// Encapsulate table-page locators and actions used by data-tables.spec.js.
export class DataTablesPage extends BasePage {
  // Build all page locators from the browser tab supplied by the dataTablesPage fixture.
  constructor(page) {
    super(page);

    // Section locator is available for future section-level interactions; no current test uses it.
    this.tablesSection = page.locator('#tables');
    // Table queried by search, row-reading, and record-lookup methods.
    this.userTable = page.locator('#dataTable');
    // Search control used by the name-search and empty-result tests.
    this.userSearchInput = page.getByPlaceholder('Search users...');
    // Role dropdown used by the role-filter test.
    this.roleFilter = page.getByTestId('table-filter');
    // Page-size dropdown used by sorting and pagination-boundary tests.
    this.rowsPerPageSelect = page.getByTestId('rows-per-page');
    // Sort control used by the ascending/descending name-order test.
    this.nameSortHeader = page.getByTestId('sort-name');
    // Next-page control clicked by the last-page navigation test.
    this.nextPageButton = page.getByTestId('page-next');
    // Previous-page control whose enabled state is asserted at the last page.
    this.previousPageButton = page.getByTestId('page-prev');
    // Summary text asserted by search, empty-result, pagination, and delete tests.
    this.paginationSummary = page.getByText(/^Showing \d+-\d+ of \d+ entries$/);

    // Edit dialog opened before verifying a selected user's current values.
    this.editDialog = page.getByTestId('modal');
    // Name input asserted by the edit-dialog test.
    this.editNameInput = page.getByTestId('edit-name-input');
    // Email input asserted by the edit-dialog test.
    this.editEmailInput = page.getByTestId('edit-email-input');

    // Card locator used to scope the editable product table.
    this.editableTableCard = page.getByTestId('editable-table-card');
    // Table locator nested within the editable card.
    this.editableTable = this.editableTableCard.getByRole('table');
    // Price input edited and read by the price-recalculation test.
    this.firstProductPriceCell = page.getByTestId('edit-price-1');
    // Quantity input edited and read by the zero-quantity test.
    this.firstProductQuantityCell = page.getByTestId('edit-qty-1');
    // First product row used as the scope for its calculated total.
    this.firstProductRow = this.editableTable.locator('tbody tr').first();
    // Fourth cell in the first product row, asserted after inline edits.
    this.firstProductTotalCell = this.firstProductRow.locator('td').nth(3);

    // Dynamic table queried by the observed-fruit-table test.
    this.dynamicFruitTable = page.locator('#dynamicFruitTable');
  }

  // Shared helper called by page actions and readers before interacting with or inspecting elements.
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

  // Enter a search query; called by the matching-user and missing-user tests.
  async searchUsers(query) {
    await this.center(this.userSearchInput);
    await this.userSearchInput.fill(query);
  }

  // Select a role filter; called by the user-role filtering test.
  async filterUsersByRole(role) {
    await this.center(this.roleFilter);
    await this.roleFilter.selectOption(role);
  }

  // Change the visible row count; called by sorting and pagination-boundary tests.
  async setRowsPerPage(size) {
    await this.center(this.rowsPerPageSelect);
    await this.rowsPerPageSelect.selectOption(String(size));
  }

  // Toggle the name sort order; called twice by the ascending/descending test.
  async sortUsersByName() {
    await this.center(this.nameSortHeader);
    await this.nameSortHeader.click();
  }

  // Move forward one page; called by the last-page navigation test.
  async goToNextPage() {
    await this.center(this.nextPageButton);
    await this.nextPageButton.click();
  }

  // Read next-button disabled state; asserted at pagination boundaries.
  async isNextPageDisabled() {
    await this.center(this.nextPageButton);
    return this.nextPageButton.isDisabled();
  }

  // Read previous-button disabled state; asserted at pagination boundaries.
  async isPreviousPageDisabled() {
    await this.center(this.previousPageButton);
    return this.previousPageButton.isDisabled();
  }

  // Return the visible pagination summary for search, pagination, and delete assertions.
  async getPaginationSummary() {
    await this.center(this.paginationSummary);
    return this.paginationSummary.innerText();
  }

  // Return trimmed text from one table column; used by search, filter, sort, pagination, and delete tests.
  async getVisibleUserColumnValues(columnIndex) {
    await this.center(this.userTable);
    // Locate current body rows so the result reflects active search/filter/pagination state.
    const rows = this.userTable.locator('tbody tr');
    const rowCount = await rows.count();
    const values = [];

    for (let index = 0; index < rowCount; index += 1) {
      // Inspect one visible row at a time; columnIndex is supplied by the calling test.
      const row = rows.nth(index);
      await this.center(row);
      const cells = await row.locator('td').allInnerTexts();
      values.push(cells[columnIndex].trim());
    }

    return values;
  }

  // Read one user row by ID; used to prepare search, edit-dialog, and delete scenarios.
  async getUserRecord(userId) {
    // Find the row containing this user's edit control, then read its displayed cells.
    const row = this.userTable
      .locator('tbody tr')
      .filter({ has: this.page.getByTestId(`edit-${userId}`) });
    await this.center(row);

    const cells = await row.locator('td').allInnerTexts();
    // Map table cells into named values so tests do not depend on raw row arrays.
    return {
      id: cells[1].trim(),
      name: cells[2].trim(),
      email: cells[3].trim(),
      role: cells[4].trim(),
      status: cells[5].trim(),
    };
  }

  // Open the selected user's edit dialog; called by the current-values test.
  async openEditDialog(userId) {
    // Build the row-specific edit locator from the requested user ID.
    const editButton = this.page.getByTestId(`edit-${userId}`);
    await this.center(editButton);
    await editButton.click();
    await this.center(this.editDialog);
  }

  // Delete a user by ID; called by the row-count test and mutates practice-page data.
  async deleteUser(userId) {
    // Build the row-specific delete locator from the requested user ID.
    const deleteButton = this.page.getByTestId(`delete-${userId}`);
    await this.center(deleteButton);
    await deleteButton.click();
  }

  // Edit the first product's price; called by the price-recalculation test.
  async editFirstProductPrice(price) {
    await this.center(this.firstProductPriceCell);
    await this.firstProductPriceCell.fill(String(price));
  }

  // Edit the first product's quantity; called by the zero-quantity test.
  async editFirstProductQuantity(quantity) {
    await this.center(this.firstProductQuantityCell);
    await this.firstProductQuantityCell.fill(String(quantity));
  }

  // Read the first product's displayed price for the price-recalculation assertion.
  async getFirstProductPrice() {
    await this.center(this.firstProductPriceCell);
    return this.firstProductPriceCell.innerText();
  }

  // Read the first product's displayed quantity for the zero-quantity assertion.
  async getFirstProductQuantity() {
    await this.center(this.firstProductQuantityCell);
    return this.firstProductQuantityCell.innerText();
  }

  // Read the calculated first-row total after a price or quantity edit.
  async getFirstProductTotal() {
    await this.center(this.firstProductTotalCell);
    return this.firstProductTotalCell.innerText();
  }

  // Read and trim all headers and rows; called by the dynamic-fruit-table test.
  async getDynamicFruitTableData() {
    await this.center(this.dynamicFruitTable);
    const headers = await this.dynamicFruitTable.locator('thead th').allInnerTexts();
    const rows = await this.dynamicFruitTable.locator('tbody tr').allInnerTexts();

    return {
      headers: headers.map((header) => header.trim()),
      rows: rows.map((row) => row.trim()),
    };
  }
}

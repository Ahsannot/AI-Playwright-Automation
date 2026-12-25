import { BasePage } from './BasePage.js';

export class DataTablesPage extends BasePage {
  constructor(page) {
    super(page);

    this.tablesSection = page.locator('#tables');
    this.userTable = page.locator('#dataTable');
    this.userSearchInput = page.getByPlaceholder('Search users...');
    this.roleFilter = page.getByTestId('table-filter');
    this.rowsPerPageSelect = page.getByTestId('rows-per-page');
    this.nameSortHeader = page.getByTestId('sort-name');
    this.nextPageButton = page.getByTestId('page-next');
    this.previousPageButton = page.getByTestId('page-prev');
    this.paginationSummary = page.getByText(/^Showing \d+-\d+ of \d+ entries$/);

    this.editDialog = page.getByTestId('modal');
    this.editNameInput = page.getByTestId('edit-name-input');
    this.editEmailInput = page.getByTestId('edit-email-input');

    this.editableTableCard = page.getByTestId('editable-table-card');
    this.editableTable = this.editableTableCard.getByRole('table');
    this.firstProductPriceCell = page.getByTestId('edit-price-1');
    this.firstProductQuantityCell = page.getByTestId('edit-qty-1');
    this.firstProductRow = this.editableTable.locator('tbody tr').first();
    this.firstProductTotalCell = this.firstProductRow.locator('td').nth(3);

    this.dynamicFruitTable = page.locator('#dynamicFruitTable');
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

  async searchUsers(query) {
    await this.center(this.userSearchInput);
    await this.userSearchInput.fill(query);
  }

  async filterUsersByRole(role) {
    await this.center(this.roleFilter);
    await this.roleFilter.selectOption(role);
  }

  async setRowsPerPage(size) {
    await this.center(this.rowsPerPageSelect);
    await this.rowsPerPageSelect.selectOption(String(size));
  }

  async sortUsersByName() {
    await this.center(this.nameSortHeader);
    await this.nameSortHeader.click();
  }

  async goToNextPage() {
    await this.center(this.nextPageButton);
    await this.nextPageButton.click();
  }

  async isNextPageDisabled() {
    await this.center(this.nextPageButton);
    return this.nextPageButton.isDisabled();
  }

  async isPreviousPageDisabled() {
    await this.center(this.previousPageButton);
    return this.previousPageButton.isDisabled();
  }

  async getPaginationSummary() {
    await this.center(this.paginationSummary);
    return this.paginationSummary.innerText();
  }

  async getVisibleUserColumnValues(columnIndex) {
    await this.center(this.userTable);
    const rows = this.userTable.locator('tbody tr');
    const rowCount = await rows.count();
    const values = [];

    for (let index = 0; index < rowCount; index += 1) {
      const row = rows.nth(index);
      await this.center(row);
      const cells = await row.locator('td').allInnerTexts();
      values.push(cells[columnIndex].trim());
    }

    return values;
  }

  async getUserRecord(userId) {
    const row = this.userTable
      .locator('tbody tr')
      .filter({ has: this.page.getByTestId(`edit-${userId}`) });
    await this.center(row);

    const cells = await row.locator('td').allInnerTexts();
    return {
      id: cells[1].trim(),
      name: cells[2].trim(),
      email: cells[3].trim(),
      role: cells[4].trim(),
      status: cells[5].trim(),
    };
  }

  async openEditDialog(userId) {
    const editButton = this.page.getByTestId(`edit-${userId}`);
    await this.center(editButton);
    await editButton.click();
    await this.center(this.editDialog);
  }

  async deleteUser(userId) {
    const deleteButton = this.page.getByTestId(`delete-${userId}`);
    await this.center(deleteButton);
    await deleteButton.click();
  }

  async editFirstProductPrice(price) {
    await this.center(this.firstProductPriceCell);
    await this.firstProductPriceCell.fill(String(price));
  }

  async editFirstProductQuantity(quantity) {
    await this.center(this.firstProductQuantityCell);
    await this.firstProductQuantityCell.fill(String(quantity));
  }

  async getFirstProductPrice() {
    await this.center(this.firstProductPriceCell);
    return this.firstProductPriceCell.innerText();
  }

  async getFirstProductQuantity() {
    await this.center(this.firstProductQuantityCell);
    return this.firstProductQuantityCell.innerText();
  }

  async getFirstProductTotal() {
    await this.center(this.firstProductTotalCell);
    return this.firstProductTotalCell.innerText();
  }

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

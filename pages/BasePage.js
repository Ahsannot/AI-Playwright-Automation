// Shared parent for feature Page Objects; it keeps the Playwright tab they operate on.
export class BasePage {
  constructor(page) {
    // The test fixture passes the same page instance to each Page Object.
    this.page = page;
  }
}

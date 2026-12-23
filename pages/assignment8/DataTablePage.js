/**
 * DataTablePage - Page Object for https://the-internet.herokuapp.com/tables
 * Reads Table 1's rows into plain objects so tests can compare them against
 * an expected JSON data set without caring about row order.
 */
class DataTablePage {
  constructor(page) {
    this.page = page;
    this.table = page.locator('#table1');
    this.rows = page.locator('#table1 tbody tr');
  }

  async goto() {
    await this.page.goto('/tables');
    await this.table.waitFor({ state: 'visible' });
  }

  async getRowCount() {
    return this.rows.count();
  }

  /**
   * Returns every row as { lastName, firstName, email, due, website }.
   * `due` is normalized to a plain number (no "$" or trailing whitespace) so
   * it can be compared directly against numeric expected values.
   */
  async getAllRowsData() {
    const count = await this.rows.count();
    const data = [];
    for (let i = 0; i < count; i++) {
      const cells = this.rows.nth(i).locator('td');
      const [lastName, firstName, email, dueText, website] = await Promise.all([
        cells.nth(0).innerText(),
        cells.nth(1).innerText(),
        cells.nth(2).innerText(),
        cells.nth(3).innerText(),
        cells.nth(4).innerText(),
      ]);
      data.push({
        lastName: lastName.trim(),
        firstName: firstName.trim(),
        email: email.trim(),
        due: parseFloat(dueText.replace('$', '').trim()),
        website: website.trim(),
      });
    }
    return data;
  }

  async findRowByLastName(lastName) {
    const rows = await this.getAllRowsData();
    return rows.find((r) => r.lastName === lastName);
  }
}

module.exports = { DataTablePage };

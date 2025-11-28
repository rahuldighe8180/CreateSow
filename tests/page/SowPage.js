export class SowPage {
  constructor(page) {
    this.page = page;
  }

  
  async openCreateSow() {
    await this.page.locator('a').filter({ hasText: 'SOW' }).nth(1).click();
    await this.page.getByRole('link', { name: ' Create SOW' }).click();
  }

  async fillSowDetails() {
    await this.page.locator('.ng-arrow-wrapper').first().click();
    await this.page.getByRole('option', { name: 'Mixed Management' }).click();

    await this.page.locator('#managed-by-msp')
      .getByRole('textbox').click();
    await this.page.getByText('SELF MANAGED').click();

    await this.page.locator('#hierarchy .ng-arrow-wrapper').click();
    await this.page.getByRole('option', { name: 'Baap company' }).click();

    await this.page.locator('#sow-template .ng-arrow-wrapper').click();
    await this.page.getByText('Mixed Management Temp T-ON').click();

    await this.page.locator('#job-posting-templates .ng-arrow-wrapper').click();
    await this.page.getByRole('option', { name: 'CodeNova tester' }).click();

    await this.page.locator('#sow-checklist .ng-arrow-wrapper').click();
    await this.page.getByRole('option', { name: 'SOW - Checklist' }).click();

    await this.page.locator('#end-date')
      .getByRole('combobox', { name: 'MM/DD/YYYY' }).click();
    await this.page.getByText('29').nth(1).click();

    await this.page.locator('#sow-currency .ng-arrow-wrapper').click();
    await this.page.getByRole('option', { name: 'INR (₹)' }).click();

    await this.page.getByRole('button', {
      name: /Get Started/i
    }).click();
  }

  async createMilestone() {
    await this.page.getByRole('button', {
      name: /Create Milestones/i
    }).click();

    await this.page.getByRole('textbox', {
      name: 'Enter Milestone Title'
    }).fill('code');

    await this.page.getByRole('combobox', {
      name: 'MM/DD/YYYY'
    }).nth(1).click();
    await this.page.getByText('29').nth(2).click();

    await this.page.getByRole('button', {
      name: 'Create Milestone',
      exact: true
    }).click();
  }
}

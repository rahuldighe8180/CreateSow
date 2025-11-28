import { test, expect } from '@playwright/test';

test.use({
  viewport: {
    height: 550,
    width: 1200
  }
  
});

test('test', async ({ page }) => {
  await page.goto('https://qa-account.simplifysandbox.net/');
  await page.getByRole('textbox', { name: 'Enter Your Email Address Or' }).click();
  await page.getByRole('textbox', { name: 'Enter Your Email Address Or' }).fill('saishnehe48@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Your Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Your Password' }).fill('Client@8010');
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await page.locator('a').filter({ hasText: 'SOW' }).nth(1).click();
  await page.getByRole('link', { name: ' Create SOW' }).click();
  await page.locator('.ng-arrow-wrapper').first().click();
  await page.getByRole('option', { name: 'Mixed Management' }).click();
  await page.locator('#managed-by-msp').getByRole('textbox').click();
  await page.getByText('SELF MANAGED').click();
  await page.locator('#hierarchy > .ng-select-container > .ng-arrow-wrapper').click();
  await page.getByRole('option', { name: 'Baap company' }).click();
  await page.locator('#sow-template > .ng-select-container > .ng-arrow-wrapper').click();
  await page.getByText('Mixed Management Temp T-ON').click();
  await page.locator('#job-posting-templates > .ng-select-container > .ng-arrow-wrapper').click();
  await page.getByRole('option', { name: 'CodeNova tester' }).click();
  await page.locator('#sow-checklist > .ng-select-container > .ng-arrow-wrapper').click();
  await page.getByRole('option', { name: 'SOW - Checklist' }).click();
  await page.locator('#end-date').getByRole('combobox', { name: 'MM/DD/YYYY' }).click();
  await page.getByText('29').nth(1).click();
  await page.locator('#sow-currency > .ng-select-container > .ng-arrow-wrapper').click();
  await page.getByRole('option', { name: 'INR (₹)' }).click();
  await page.getByRole('button', { name: 'Get Started ' }).click();
  await page.getByRole('button', { name: 'add Create Milestones' }).click();
  await page.getByRole('textbox', { name: 'Enter Milestone Title' }).click();
  await page.getByRole('textbox', { name: 'Enter Milestone Title' }).fill('code');
  await page.getByRole('combobox', { name: 'MM/DD/YYYY' }).nth(1).click();
  await page.getByText('29').nth(2).click();
  await page.getByRole('button', { name: 'Create Milestone', exact: true }).click();
});
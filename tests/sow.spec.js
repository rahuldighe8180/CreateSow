// // import { test, expect } from '@playwright/test';

// // test('test', async ({ page }) => {
// //   await page.goto('https://qa-account.simplifysandbox.net/');
// //   await page.getByRole('textbox', { name: 'Enter Your Email Address Or' }).click();
// //   await page.getByRole('textbox', { name: 'Enter Your Email Address Or' }).click();
// //   await page.getByRole('textbox', { name: 'Enter Your Email Address Or' }).fill('saishnehe48@gmail.com');
// //   await page.getByRole('textbox', { name: 'Enter Your Password' }).click();
// //   await page.getByRole('textbox', { name: 'Enter Your Password' }).fill('Client@8010');
// //   await page.getByRole('button', { name: 'Sign In', exact: true }).click();
// //   await page.locator('a').filter({ hasText: 'SOW' }).nth(1).click();
// //   await page.getByRole('link', { name: ' Create SOW' }).click();
// //   await page.locator('.ng-arrow-wrapper').first().click();
// //   await page.getByRole('option', { name: 'Independent Contractor' }).click();
// //   await page.locator('#managed-by-msp > .ng-select-container > .ng-arrow-wrapper').click();
// //   await page.getByRole('option', { name: 'CodeNova MSP' }).click();
// //   await page.locator('#hierarchy > .ng-select-container > .ng-arrow-wrapper').click();
// //   await page.getByRole('option', { name: 'react' }).click();
// //   await page.locator('#sow-template > .ng-select-container > .ng-arrow-wrapper').click();
// //   await page.getByRole('option', { name: 'Independent Contractor Temp T-OFF' }).click();
// //   await page.locator('#job-posting-templates > .ng-select-container > .ng-arrow-wrapper').click();
// //   await page.getByRole('option', { name: 'CodeNova tester' }).click();
// //   await page.locator('div').filter({ hasText: /^Select$/ }).first().click();
// //   await page.getByRole('option', { name: 'SOW - Checklist' }).click();
// //   await page.locator('#end-date').getByRole('combobox', { name: 'MM/DD/YYYY' }).click();
// //   await page.locator('#end-date').getByRole('combobox', { name: 'MM/DD/YYYY' }).click();
// //   await page.getByText('28').nth(1).click();
// //   await page.locator('#sow-currency > .ng-select-container > .ng-value-container > .ng-input > input').click();
// //   await page.getByRole('option', { name: 'USD ($)' }).click();
// //   await page.getByRole('button', { name: 'Get Started ' }).click();
// //   await page.getByRole('button', { name: 'add Create Milestones' }).click();
// //   await page.getByRole('textbox', { name: 'Enter Milestone Title' }).click();
// //   await page.getByRole('textbox', { name: 'Enter Milestone Title' }).fill('code');
// //   await page.locator('app-create-milestone').getByRole('spinbutton', { name: '0.00' }).click();
// //   await page.getByRole('combobox', { name: 'MM/DD/YYYY' }).nth(1).click();
// //   await page.getByRole('row', { name: '24 25 26 27 28 29' }).getByLabel('28').click();
// //   await page.getByText('close').click();
// // });





// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {

//   // ✅ Page load wait (max 60 sec)
//   await page.goto('https://qa-account.simplifysandbox.net/', {
//     waitUntil: 'load',
//     timeout: 60000
//   });

//   // ✅ Email
//   const emailInput = page.getByRole('textbox', { name: 'Enter Your Email Address Or' });
//   await emailInput.waitFor({ state: 'visible', timeout: 30000 });
//   await emailInput.fill('saishnehe48@gmail.com');

//   // ✅ Password
//   const passwordInput = page.getByRole('textbox', { name: 'Enter Your Password' });
//   await passwordInput.waitFor({ state: 'visible', timeout: 30000 });
//   await passwordInput.fill('Client@8010');

//   // ✅ Sign In
//   const signInBtn = page.getByRole('button', { name: 'Sign In', exact: true });
//   await signInBtn.waitFor({ state: 'visible', timeout: 30000 });
//   await signInBtn.click();

//   // ✅ Wait dashboard load
//   await page.waitForLoadState('networkidle');

//   // ✅ Open SOW
//   await page.locator('a').filter({ hasText: 'SOW' }).nth(1).click();

//   // ✅ Create SOW
//   await page.getByRole('link', { name: ' Create SOW' }).click();

//   // ✅ Contractor Type dropdown
//   await page.locator('.ng-arrow-wrapper').first().click();
//   await page.getByRole('option', { name: 'Independent Contractor' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'Independent Contractor' }).click();

//   // ✅ Managed by MSP
//   await page.locator('#managed-by-msp .ng-arrow-wrapper').click();
//   await page.getByRole('option', { name: 'CodeNova MSP' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'CodeNova MSP' }).click();

//   // ✅ Skill
//   await page.locator('#hierarchy .ng-arrow-wrapper').click();
//   await page.getByRole('option', { name: 'react' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'react' }).click();

//   // ✅ SOW Template
//   await page.locator('#sow-template .ng-arrow-wrapper').click();
//   await page.getByRole('option', { name: 'Independent Contractor Temp T-OFF' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'Independent Contractor Temp T-OFF' }).click();

//   // ✅ Job Posting Template
//   await page.locator('#job-posting-templates .ng-arrow-wrapper').click();
//   await page.getByRole('option', { name: 'CodeNova tester' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'CodeNova tester' }).click();

//   // ✅ Checklist
//   await page.locator('div', { hasText: /^Select$/ }).first().click();
//   await page.getByRole('option', { name: 'SOW - Checklist' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'SOW - Checklist' }).click();

//   // ✅ End date
//   await page.locator('#end-date').getByRole('combobox').click();
//   await page.getByText('28').nth(1).waitFor({ state: 'visible' });
//   await page.getByText('28').nth(1).click();

//   // ✅ Currency
//   await page.locator('#sow-currency input').click();
//   await page.getByRole('option', { name: 'USD ($)' })
//     .waitFor({ state: 'visible', timeout: 30000 });
//   await page.getByRole('option', { name: 'USD ($)' }).click();

//   // ✅ Get Started
//   await page.getByRole('button', { name: 'Get Started ' }).click();

//   // ✅ Create Milestone
//   await page.getByRole('button', { name: 'add Create Milestones' }).click();

//   // ✅ Milestone Title
//   const milestoneTitle = page.getByRole('textbox', { name: 'Enter Milestone Title' });
//   await milestoneTitle.waitFor({ state: 'visible' });
//   await milestoneTitle.fill('code');

//   // ✅ Milestone Date
//   await page.getByRole('combobox', { name: 'MM/DD/YYYY' }).nth(1).click();
//   await page.getByRole('row', { name: '24 25 26 27 28 29' })
//     .getByLabel('28')
//     .click();

//   // ✅ Close modal
//   await page.getByText('close').click();

// });

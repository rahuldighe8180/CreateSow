export class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://qa-account.simplifysandbox.net/');
  }

  async login(email, password) {
    await this.page.getByRole('textbox', {
      name: 'Enter Your Email Address Or'
    }).fill(email);

    await this.page.getByRole('textbox', {
      name: 'Enter Your Password'
    }).fill(password);

    await this.page.getByRole('button', {
      name: 'Sign In',
      exact: true
    }).click();

    // ✅ dashboard load wait
    await this.page.waitForLoadState('networkidle');
  }
}

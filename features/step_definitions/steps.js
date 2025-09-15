const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I am on the login page', async function () {
  await this.loadUsers(); // Load users from CSV
  await this.page.goto('https://tracelog14.slashrtc.in/index.php/login');
  await this.page.waitForSelector('#loginForm', { timeout: 15000 });
});

When('I login with user from CSV row {int}', async function (rowIndex) {
  this.setCurrentUser(rowIndex);
  const { username, password } = this.currentUser;
  
  console.log(`Logging in with user: ${username}`);
  
  await this.page.fill('input[name="username"]', username);
  await this.page.fill('input[name="password"]', password);
  await this.page.click('#loginProcess');
  await this.page.waitForLoadState('networkidle');
});

Then('I should be redirected to the dashboard', async function () {
  await this.page.waitForTimeout(2000);
  const currentUrl = this.page.url();
  expect(currentUrl).not.toContain('/login');
  
  // Logout or go back to login page for next test
  await this.page.goto('https://tracelog14.slashrtc.in/index.php/login');
  await this.page.waitForSelector('#loginForm');
});
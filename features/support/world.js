const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium, firefox, webkit } = require('playwright');
const { readCSV } = require('./dataReader');

class CustomWorld {
  constructor({ parameters }) {
    this.browser = null;
    this.context = null;
    this.page = null;
    this.users = [];
    this.currentUser = null;
    this.userIndex = null;
    this.parameters = parameters;
  }

  async initBrowser() {
    // Use different browser types for different users
    const browserTypes = [chromium, firefox, webkit];
    const browserType = browserTypes[this.userIndex % browserTypes.length];
    
    this.browser = await browserType.launch({ 
      headless: this.parameters.headless 
    });
    
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    
    return this.page;
  }

  async loadUsers() {
    if (this.users.length === 0) {
      this.users = await readCSV('./data/agents.csv');
    }
  }

  setCurrentUser(userIndex = 0) {
    if (userIndex >= 0 && userIndex < this.users.length) {
      this.currentUser = this.users[userIndex];
    } else {
      throw new Error(`User index ${userIndex} out of bounds. Valid indices: 0 to ${this.users.length - 1}`);
    }
  }

  async closeBrowser() {
    if (this.browser) {
      await this.browser.close();
    }
  }
}

setWorldConstructor(CustomWorld);
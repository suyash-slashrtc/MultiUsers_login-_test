const { setWorldConstructor } = require('@cucumber/cucumber');
const { readCSV } = require('./dataReader');

class CustomWorld {
  constructor() {
    this.browser = null;
    this.page = null;
    this.context = null;
    this.users = [];
    this.currentUser = null;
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
}

setWorldConstructor(CustomWorld);
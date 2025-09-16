const { After, Before, AfterStep, setDefaultTimeout } = require('@cucumber/cucumber');
const path = require('path');

setDefaultTimeout(60 * 1000);

Before(async function (scenario) {
  // Generate a unique user index based on scenario name
  const scenarioName = scenario.pickle.name;
  this.userIndex = Math.abs(hashCode(scenarioName)) % 100; // Modulo 100 for safety
  
  await this.loadUsers();
  await this.initBrowser();
});

// Take screenshot after each step if it fails
AfterStep(async function ({ result }) {
  if (result.status === 'FAILED') {
    const screenshotsDir = path.join(process.cwd(), 'screenshots');
    const fs = require('fs');
    if (!fs.existsSync(screenshotsDir)) {
      fs.mkdirSync(screenshotsDir, { recursive: true });
    }
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const scenarioName = this.scenario?.name || 'unknown-scenario';
    const sanitizedName = scenarioName.replace(/[^a-zA-Z0-9]/g, '_');
    const screenshotPath = path.join(screenshotsDir, `FAILED_${sanitizedName}_${timestamp}.png`);
    
    await this.page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`Screenshot saved: ${screenshotPath}`);
  }
});

After(async function () {
  await this.closeBrowser();
});

// Helper function to generate consistent hash
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
// support/hooks.js
const { Before, After, BeforeAll, AfterAll, setDefaultTimeout, AfterStep } = require('@cucumber/cucumber');
const { remote } = require('webdriverio');
const { android, ios } = require('./appium.config');
const World = require('./world');

const fs = require('fs');
const path = require('path');

setDefaultTimeout(60 * 1000); // 60 seconds

let driver;
const { execSync } = require('child_process');

BeforeAll(async function () {
  // Delete the folder if it exists (and its contents)
  try {
    await fs.promises.rmdir(`screenshots/`, { recursive: true }); // Remove the folder and its contents
  } catch (err) {
    if (err.code !== 'ENOENT') {
      console.error(`Error removing folder: ${err}`);
    }
  }
});

Before(async function (scenario) {
  const adbCommand = "adb -s emulator-5554 shell pm clear com.nutrisense.alpha";
  try {
    console.log(execSync(adbCommand).toString());
  } catch (e) {
    console.error(e.stderr.toString());
  }

  const platform = process.env.PLATFORM === 'ios' ? ios : android;
  driver = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    capabilities: {
      'appium:platformName': 'Android',
      'appium:deviceName': 'emulator-5554',
      'appium:app': 'E:\\Workspace\\nutrisense-app\\app\\app-alpha-release.apk',
      'appium:automationName': 'UiAutomator2',
      'appium:appPackage': 'com.nutrisense.alpha',
      'appium:noReset': false, // Important: Set to false to clear app data
    },
  });

  World.driver = driver;
  World.scenario = scenario;
});

After(async function (scenario) {
  if (scenario.result.status === 'FAILED') {
    const screenshot = await driver.takeScreenshot();
    this.attach(screenshot, 'image/png');
  }

  if (driver) {
    try {
      await driver.deleteSession();
      console.log("Appium session closed.");
    } catch (error) {
      console.error("Error closing Appium session:", error);
    }
    driver = null; // Reset driver to null
    World.driver = null; // Reset World.driver to null
  }
});

AfterStep(async function (scenario) {
  if (!driver) return; // Exit if driver has already been closed.
  const screenshot = await driver.takeScreenshot();
  const folderName = scenario.pickle.name.replace(/\s+/g, '-');
  const filename = `screenshot-${Date.now()}.png`;
  const filepath = path.join(`screenshots/${folderName}`, filename); // Assuming a 'screenshots' folder

  await fs.promises.mkdir(`screenshots/${folderName}`, { recursive: true });
  await fs.promises.writeFile(filepath, screenshot, 'base64'); // Save the screenshot

  await new Promise((resolve, reject) => {
    this.attach(fs.createReadStream(filepath), 'image/png', (err) => {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
});
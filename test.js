// test.js
const { remote } = require('webdriverio');

async function runTest() {
  const client = await remote({
    hostname: '127.0.0.1',
    port: 4723,
    capabilities: {
    'appium:platformName': 'Android',
    'appium:deviceName': '192.168.29.227:40057',
    'appium:app': 'E:\\Workspace\\nutrisense-app\\app\\app-alpha-release.apk',
    'appium:automationName': 'UiAutomator2',
    'appium:appPackage': 'com.nutrisense.alpha',
    },
  });

  try {
    console.log("Session started sucessfully");
    await client.deleteSession();
  } catch (error) {
    console.error('Test failed:', error);
  }
}

runTest();
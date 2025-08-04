module.exports = {
    android: {
      platformName: 'Android',
      platformVersion: '11',
      // deviceName: '192.168.29.227:40057',
      deviceName: 'emulator-5554',
      app: 'app/app-alpha-release.apk', 
      automationName: 'UiAutomator2',
      appPackage : 'com.nutrisense.alpha'
    },
    ios: {
      platformName: 'iOS',
      platformVersion: 'YOUR_IOS_VERSION',
      deviceName: 'YOUR_IOS_DEVICE_NAME',
      app: 'YOUR_IOS_APP_PATH',
      automationName: 'XCUITest',
      xcodeOrgId: 'YOUR_XCODE_ORG_ID',
      xcodeSigningId: 'YOUR_XCODE_SIGNING_ID',
    },
  };
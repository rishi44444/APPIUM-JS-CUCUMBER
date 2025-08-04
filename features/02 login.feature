# features/login.feature
Feature: User Login

  #Background:
   # When User tap on "Already have an account" button
@login1  
  Scenario: Use existing account with valid sensor setup
    When User tap on "Already have an account" button
    When User enter "login-test01@nutrisense.io" value in "Email" field in signin page
    And User enter "Abcde12345" value in "Password" field in signin page
    And User tap on "Log In" button
    Then User verify that "Home" page is displayed
    Then User wait for "10 seconds"
    And User tap on "Continue" button
    When User tap on Back button
    Then User wait for "10 seconds"
    When User click on profile icon
    And User tap on "Settings" button
    And User tap on "Sensor" button
    Then User verify that "Last Sync" page is displayed

@login2
Scenario: Use existing account without sensor setup
    When User tap on "Already have an account" button
    When User enter "login-test02@nutrisense.io" value in "Email" field in signin page
    And User enter "Abcde12345" value in "Password" field in signin page
    And User tap on "Log In" button
    Then User verify that "Home" page is displayed
    Then User wait for "10 seconds"
     And User tap on "Continue" button
     When User tap on Back button
     Then User wait for "10 seconds"
    When User click on profile icon
    And User tap on "Settings" button
    And User tap on "Sensor" button
    Then User verify that "You do not have an active sensor" page is displayed

@login3
Scenario: Create new account & login using the new account details
    When User tap on "Sign Up" button
    And User tap on "Skip" button
    And User tap on "Glucose Programs" button
  # And User selects the I am eligible checkbox
    And User selects the terms and policy checkbox
    And User tap on "Sign Up with Email" button
    When User enter "random" value in "FirstName" field
    And User enter "random" value in "LastName" field
    And User enter the phone number
    And User enter "login-te7793@nutrisense.io" value in "Email" field
    And User enter "Abcde12345" value in "Password" field
    And User selects the optional consent checkbox
    And User tap on Create Account button

    Then User verify that "Medical Disclaimer" page is displayed
    And User selects "the Medical Disclaimer and agree that the Nutrisense mobile application is for educational purposes only." checkbox by 'text'
    And User tap on "Next" button

    Then User verify that "Stelo Checkout" page is displayed
    And User tap on "I acknowledge." button
    And User tap on "Add to Cart" button
    And User tap on "1 Month" button
    And User tap on "Next" button
    Then User verify that "Checkout" page is displayed
    When User added the valid payment details
    And User selects a valid shipping address
    And User tap on "Check Out" button
    Then User verify that "Payment successful!" page is displayed
      
    And User tap on "Explore The App" button
    And User selects "have read the courtesy reminder and accept the terms of service" checkbox by 'text'
    And User scroll to "Next" button
    And User tap on "Next" button
    And User tap on "Continue" button
    When User tap on Back button

    Then User verify that "Home" page is displayed
    When User click on profile icon

    And User scroll to "Sign out" button
    And User tap on "Sign out" button
    And User tap on "Already have an account" button
    And User enter "login-te7793@nutrisense.io" value in "Email" field in signin page
    And User enter "Abcde12345" value in "Password" field in signin page
    And User tap on "Log In" button
    Then User verify that "Home" page is displayed
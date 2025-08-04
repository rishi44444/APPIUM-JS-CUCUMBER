Feature: Complete the registration process

  Background:
    When User tap on "Sign Up" button
    And User tap on "Skip" button
    And User tap on "Glucose Programs" button
  # And User selects the I am eligible checkbox
    And User selects the terms and policy checkbox
    And User tap on "Sign Up with Email" button

@test1
  Scenario: Create a new user with default sensor selection
    When User enter "random" value in "FirstName" field
    And User enter "random" value in "LastName" field
    And User enter the phone number
    And User enter "random" value in "Email" field
    And User enter "random" value in "Password" field
    And User selects the optional consent checkbox
    And User tap on Create Account button
    
    Then User verify that "Medical Disclaimer" page is displayed
    And User selects "the Medical Disclaimer and agree that the Nutrisense mobile application is for educational purposes only." checkbox by 'text'
    And User tap on "Next" button

    Then User verify that "Medical Disclaimer" page is displayed
    And User tap on "Select Date" button
    And User tap on OK button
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

#    Then User verify that CGM Programs page is displayed
#    When User added the valid payment details
#    And User selects a valid shipping address

@test2
  Scenario: Verify if the user sign up with already registered account should get proper error
    When User enter "random" value in "FirstName" field
    And User enter "random" value in "LastName" field
    And User enter the phone number
    And User enter "login-test01@nutrisense.io" value in "Email" field
    And User enter "random" value in "Password" field
    And User selects the optional consent checkbox
    And User tap on Create Account button
    Then User verify that "Member with this email already exists!" error is displayed


@test3
  Scenario: Registration with invalid selection 
    When User enter "random" value in "FirstName" field
    And User enter "random" value in "LastName" field
    And User enter the phone number
    And User enter "random" value in "Email" field
    And User enter "random" value in "Password" field
    And User selects the optional consent checkbox
    And User tap on Create Account button
    When User wait for "20 seconds"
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
    And User tap on "Nutritionist" button

    Then User verify that "Nutritionist" page is displayed
    When User wait for "10 seconds"
    And User tap on "Learn More" button
    And User tap on "Get Started" button

    Then User verify that "Video Call" page is displayed
    And User tap on "Add Insurance" button
    And User scroll to "Continue" button
    And User tap on "Continue" button
    And User tap on "Anthem" button
    And User scroll to "Next" button
    And User tap on "Next" button
    And User tap on "Weight Loss" button
    And User scroll to "Next" button
    And User tap on "Next" button
    And User tap on "Select Date" button
    And User tap on OK button
    And User tap on "Next" button
    And User enter value in Member ID field
    And User tap on "Next" button
    And User tap on "Next" button
    And User enter value in Group Number field
    And User tap on "Next" button
    And User tap on "Next" button
    When User wait for "10 seconds"
    And User tap on "Self" button
    And User tap on "Next" button
    Then User verify that "Thanks for your interest in Nutrisense" page is displayed
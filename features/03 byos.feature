Feature: Bring Your Own CGM Setup As a user  

@byos
  Scenario: User selects 'Bringing my own CGM' and continues setup  
    When User tap on "Sign Up" button
    And User tap on "Skip" button
    And User tap on "Bringing My Own CGM" button
    And User tap on "FreeStyle Libre 2" button
    And User tap on "Next" button
    And User selects the I am eligible checkbox
    And User tap on "Sign Up with Email" button
    When User enter "random" value in "FirstName" field
    And User enter "random" value in "LastName" field
    And User enter "random" value in "Email" field
    And User enter "random" value in "Password" field
  # And User selects the I agree tnc checkbox
    And User tap on "Create Account" button

    Then User verify that "How your free trial works" page is displayed
    And User tap on "Start my free trial" button
    Then User verify that "Checkout" page is displayed
    When User added the valid payment details
    And User selects a valid shipping address for byos
    And User scroll to "Check Out" button
    And User tap on "Check Out" button
    Then User wait for "10 seconds"
    And User tap on "Gut Health" button
    And User scroll to "Next" button
    And User tap on "Next" button
    
    Then User verify that "Welcome to Nutrisense!" page is displayed
    Then User wait for "10 seconds"
    And User tap on "Continue" button
    And User tap on "Skip Tutorials and Connect Your Sensor" button
    And User tap on "Skip for Now" button
    Then User verify that "Today" page is displayed

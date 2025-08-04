Feature: User add events details and delete events details

@events  
  Scenario: Use add events details
    When User tap on "Already have an account" button
    When User enter "login-test01@nutrisense.io" value in "Email" field in signin page
    And User enter "Abcde12345" value in "Password" field in signin page
    And User tap on "Log In" button
    
    Then User verify that "Home" page is displayed
    Then User wait for "10 seconds"
    And User tap on "Continue" button
    When User tap on Back button
    And User tap on "Events" button
    Then User wait for "10 seconds"
    When User tap on Open Menu button
    And User tap on "Add a Measurement" button
    And User enter "176" pound in the Value field
    And User tap on "Save" button
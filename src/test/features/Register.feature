Feature: User Registraton Functionality

Description : The user is able to create a new account with valid details

 Scenario: verify user Registraton with valid data
  
    Given the user is on the Register page
    And the user enters the personal details and password
    Then the user should see a success message 
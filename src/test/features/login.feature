Feature: Login Functionality
Description: the user should be able to login using valid credentials

Scenario Outline:
          Given the user is on the Register page
          And the user clicks on the login link
          And the user enter "<email>" and "<password>"
          And the user clicks on the login button
          Then the user should be able to see "<result>"

Examples:
        |email|password|result|
        |ksddfth@gmail.com|123456|Log out|
        |vgwxxhg@gmail.com|123456|No customer account found|   
        |ksddfth@gmail.com|12ccd |The credentials provided are incorrect|      
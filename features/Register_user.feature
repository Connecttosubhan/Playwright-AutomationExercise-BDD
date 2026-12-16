Feature: Register User
    As a user
    I want to register an account
    So that I can access the application
    
    Scenario: Successful registration
        Given I am on the registration page
        When I fill in the registration form with valid details
        And I submit the registration form
        Then I should land on a sign up page

    Scenario: Failed registration due to giving already existing mail id
        Given I am on the registration page
        When I fill in the registration form with Existing mail id
        And I submit the registration form
        Then I should show an Error Message "Email Address already exist!"
    
    #Scenario: Registration with missing information
        #Given I am on the registration page
        #When I fill in the registration form with missing details
        #And I submit the form
        #Then I should see an error message indicating the missing fields
    
    #Scenario: Registration with invalid email format
        #Given I am on the registration page
        #When I fill in the registration form with an invalid email format
        #And I submit the form
        #Then I should see an error message indicating the invalid email format
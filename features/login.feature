Feature: Playwright Homepage
  Scenario: Verify title
    Given I open the Playwright homepage
    Then the page title should contain "Playwright"

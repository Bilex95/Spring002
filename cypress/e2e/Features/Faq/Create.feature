Feature: FAQ Create functionality

  @CreateFAQ
  Scenario: Successfully create a new FAQ
    Given I navigate to the FAQ settings page
    When I click on the add FAQ button
    And I enter the FAQ question
    And I enter the FAQ answer
    And I submit the FAQ form
    Then the new FAQ should be created successfully

Feature: FAQ Edit functionality

  @EditFAQ
  Scenario: Successfully edit an FAQ
    Given I navigate to the FAQ settings page
    And an FAQ exists in the list
    When I click on the three-dot menu for the FAQ
    And I click on the edit option
    And I update the FAQ question
    And I update the FAQ answer
    And I click the update FAQ button
    Then the FAQ should be updated successfully

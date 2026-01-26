Feature: FAQ Delete functionality

  @DeleteFAQ
  Scenario: Successfully delete an FAQ
    Given I navigate to the FAQ settings page
    And an FAQ exists in the list
    When I click on the three-dot menu for the FAQ
    And I click on the delete option
    Then the FAQ should be deleted from the list

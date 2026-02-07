Feature: EDIT FAQ

  @EditFAQ
  Scenario: Successfully edit an FAQ
    Given that I have accessed the FAQ page
    And an FAQ exists in the list
    When I click on the three-dot menu for the FAQ
    And I click on the edit option
    Then the FAQ should be updated successfully

Feature: CREATE FAQ

  @CreateFAQ
  Scenario: Successfully create an FAQ
    Given that I am on the website and have accessed the FAQ feature
    When I click on the create button
    And I input all the required details
    And I click save
    Then I can be able to create new FAQ

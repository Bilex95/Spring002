Feature: Blog Edit functionality

  @EditBlog
  Scenario: Successfully edit a blog post
    Given I am on the dashboard page
    When I navigate to the blog section
    And a blog post exists in the list
    And I click on the edit button for the blog post
    And I update the blog title
    And I update the blog content
    And I click the update button
    Then the blog post should be updated successfully
Feature: Blog Delete functionality

  @DeleteBlog
  Scenario: Successfully delete a blog post
    Given I am on the dashboard page
    When I navigate to the blog section
    And a blog post exists in the list
    And I click on the delete button for the blog post
    And I confirm the deletion
    Then the blog post should be deleted from the list
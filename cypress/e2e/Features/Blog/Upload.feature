Feature: Blog Upload functionality

  @UploadBlog
  Scenario: Successfully upload a blog post
    Given I am on the dashboard page
    When I navigate to the blog section
    And I click on the "Create New Blog" button
    And I fill in the blog title
    And I fill in the blog content
    And I click the submit button
    Then the blog post should be created successfully
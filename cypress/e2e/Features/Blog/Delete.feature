Feature: DELETE BLOG

  @DeleteBlog
  Scenario: Successfully delete a blog post
    Given that I am on the Blog post and have selected a blog content
    When I click on delete
    Then I can delete delete a blog content that is unwanted on the website
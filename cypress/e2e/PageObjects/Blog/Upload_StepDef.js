import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("I am on the dashboard page", () => {
  cy.visit("https://cypress-course-apps-signup.vercel.app/");
  cy.get("#email-id").type("test@example.com");
  cy.get(".password").type("Password123!");
  cy.get("select").select("User");
  cy.get("#check-me").check();
  cy.get(".btn-submit").click();
  cy.url().should("include", "/dashboard");
});

When("I navigate to the blog section", () => {
  // Assuming there's a blog link or button on the dashboard
  cy.get("#blog-link").click(); // Replace with actual selector
});

And('I click on the "Create New Blog" button', () => {
  cy.get("#create-blog-btn").click(); // Replace with actual selector
});

And("I fill in the blog title", () => {
  cy.get("#blog-title").type("My Blog Title"); // Replace with actual selector
});

And("I fill in the blog content", () => {
  cy.get("#blog-content").type("This is the content of my blog post."); // Replace with actual selector
});

And("I click the submit button", () => {
  cy.get("#submit-blog-btn").click(); // Replace with actual selector
});

Then("the blog post should be created successfully", () => {
  // Verify the blog is created, perhaps check for success message or the blog in list
  cy.get(".success-message").should("contain", "Blog created successfully"); // Replace with actual verification
});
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
  cy.get("#blog-link").click(); // Replace with actual selector
});

And("a blog post exists in the list", () => {
  // Assume there's at least one blog post, or create one if needed
  cy.get(".blog-item").should("have.length.greaterThan", 0);
});

And("I click on the delete button for the blog post", () => {
  cy.get(".blog-item").first().find(".delete-btn").click(); // Click delete on first blog
});

And("I confirm the deletion", () => {
  // Assuming there's a confirmation dialog
  cy.get(".confirm-delete-btn").click(); // Replace with actual selector
});

Then("the blog post should be deleted from the list", () => {
  // Verify the blog is deleted
  cy.get(".blog-item").should("have.length.lessThan", 1); // Assuming it was the only one, or check specific
});
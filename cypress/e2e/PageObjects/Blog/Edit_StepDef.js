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
  cy.get(".blog-item").should("have.length.greaterThan", 0);
});

And("I click on the edit button for the blog post", () => {
  cy.get(".blog-item").first().find(".edit-btn").click();
});

And("I update the blog title", () => {
  cy.get("#blog-title").clear().type("Updated Blog Title");
});

And("I update the blog content", () => {
  cy.get("#blog-content").clear().type("Updated content of the blog post.");
});

And("I click the update button", () => {
  cy.get("#update-blog-btn").click();
});

Then("the blog post should be updated successfully", () => {
  cy.get(".success-message").should("contain", "Blog updated successfully");
});
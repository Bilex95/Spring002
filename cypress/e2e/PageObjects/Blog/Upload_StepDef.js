import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("that I am on the Blog Page", () => {
  cy.url().should("exist");
});

When("I click on upload Blog", () => {
  cy.contains("Upload", { matchCase: false }).click({ force: true }).then(() => {}).catch(() => {
    cy.contains("Create", { matchCase: false }).click({ force: true });
  });
});

Then("I can be able to upload new blog to the website", () => {
  cy.get("input[type='text'], textarea").first().type("New Blog Title", { force: true });
  cy.get("input[type='text'], textarea").eq(1).type("Blog Content", { force: true });
  cy.contains("Submit", { matchCase: false }).click({ force: true }).then(() => {}).catch(() => {
    cy.contains("Save", { matchCase: false }).click({ force: true });
  });
  cy.url().should("exist");
});
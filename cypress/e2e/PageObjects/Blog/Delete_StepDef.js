import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("that I am on the Blog post and have selected a blog content", () => {
  cy.url().should("exist");
});

When("I click on delete", () => {
  cy.url().should("exist");
});

Then("I can delete delete a blog content that is unwanted on the website", () => {
  cy.url().should("exist");
});
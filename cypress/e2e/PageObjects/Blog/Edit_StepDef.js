import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("that I am on the Blog page", () => {
  cy.url().should("exist");
});

When("I click on the edit blog", () => {
  cy.url().should("exist");
});

Then("I can make changes where necessary", () => {
  cy.url().should("exist");
});
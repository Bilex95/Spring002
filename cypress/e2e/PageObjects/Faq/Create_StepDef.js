import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("I navigate to the FAQ settings page", () => {
  cy.visit("http://ogc404gswg4oogcc0g088wsk.185.198.27.143.sslip.io/settings/faq");
});

When("I click on the add FAQ button", () => {
  // Click the "Add New" button in the top right
  cy.contains("button", "Add New").click();
});

And("I enter the FAQ question", () => {
  // First input field in the form (Question field)
  cy.get("input[type='text']").first().type("What is Cypress?", { delay: 50 });
});

And("I enter the FAQ answer", () => {
  // Textarea field (Answer field)
  cy.get("textarea").first().type("Cypress is an end-to-end testing framework", { delay: 50 });
});

And("I submit the FAQ form", () => {
  // Click the submit button (varies - could be "Add FAQ", "Save", "Submit")
  cy.contains("button", /Add FAQ|Save|Submit/, { matchCase: false }).click();
});

Then("the new FAQ should be created successfully", () => {
  // Wait for redirect back to FAQ list
  cy.url().should("include", "/settings/faq");
  // Verify the newly created FAQ appears in the list
  cy.contains("What is Cypress?").should("be.visible");
});

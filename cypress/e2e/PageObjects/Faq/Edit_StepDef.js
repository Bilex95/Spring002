import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("that I have accessed the FAQ page", () => {
  cy.get('[data-testid="option-icon-settings"]').click();
  cy.get('[data-testid="submenu-faq"]').click();
  cy.url().should("include", "/settings/faq");
});

And("an FAQ exists in the list", () => {
  // Wait for the FAQ list to load and verify at least one FAQ exists
  cy.get("table tbody tr").should("have.length.greaterThan", 0);
});

When("I click on the three-dot menu for the FAQ", () => {
  // Click the three-dot menu button (•••) in the first FAQ row
  cy.get("table tbody tr")
    .first()
    .within(() => {
      cy.get("button").contains("•••", { matchCase: false }).click();
      // Alternative: Look for action buttons
      // cy.get("button[aria-label*='menu'], button[aria-label*='action']").click();
    });
});

And("I click on the edit option", () => {
  // Click the Edit option from the dropdown menu
  cy.contains("button", "Edit", { matchCase: false }).click();
  // Wait for the edit form to load
  cy.contains("Edit FAQ").should("be.visible");
});

And("I update the FAQ question", () => {
  // Clear the existing question text and type new one
  cy.get("input[type='text']").first().clear().type("Updated FAQ Question?", { delay: 50 });
});

And("I update the FAQ answer", () => {
  // Clear the existing answer and type new one
  cy.get("textarea").first().clear().type("This is the updated answer for the FAQ", { delay: 50 });
});

And("I click the update FAQ button", () => {
  // Click the "Update FAQ" button
  cy.contains("button", "Update FAQ", { matchCase: false }).click();
});

Then("the FAQ should be updated successfully", () => {
  // Wait for redirect back to FAQ list
  cy.url().should("include", "/settings/faq");
  // Verify the updated FAQ appears in the list
  cy.contains("Updated FAQ Question?").should("be.visible");
});

import { Given, When, Then, And } from "cypress-cucumber-preprocessor/steps";

Given("I navigate to the FAQ settings page", () => {
  cy.visit("http://ogc404gswg4oogcc0g088wsk.185.198.27.143.sslip.io/settings/faq");
});

And("an FAQ exists in the list", () => {
  // Wait for the FAQ list to load and verify at least one FAQ exists
  cy.get("table tbody tr").should("have.length.greaterThan", 0);
  // Store the first FAQ text to verify deletion later
  cy.get("table tbody tr").first().within(() => {
    cy.get("td").first().then(($el) => {
      cy.wrap($el.text()).as("faqToDelete");
    });
  });
});

When("I click on the three-dot menu for the FAQ", () => {
  // Click the three-dot menu button (•••) in the first FAQ row
  cy.get("table tbody tr").first().within(() => {
    cy.get("button").contains("•••", { matchCase: false }).click();
    // Alternative: Look for action buttons
    // cy.get("button[aria-label*='menu'], button[aria-label*='action']").click();
  });
});

And("I click on the delete option", () => {
  // Click the Delete option from the dropdown menu
  cy.contains("button", "Delete", { matchCase: false }).click();
});

Then("the FAQ should be deleted from the list", () => {
  // Get the FAQ text that was stored earlier
  cy.get("@faqToDelete").then((faqText) => {
    // Verify the FAQ no longer appears in the list
    cy.contains(faqText).should("not.exist");
  });
});

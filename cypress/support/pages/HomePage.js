const selectors = {
  welcomeTitle: ".jumbotron h1",
  welcomeAdminMessage: ".jumbotron p.lead",
};

export const homePage = {
  visit() {
    cy.visit("/");
  },

  validateWelcomeTitle(expectedHomeTitle) {
    cy.get(selectors.welcomeTitle, { timeout: 10000 }).should(
      "contain",
      expectedHomeTitle,
    );
  },

  validateAdminWelcomeTitle(userName, expectedAdminHomeTitle) {
    cy.get(selectors.welcomeTitle, { timeout: 10000 })
      .should("contain", expectedAdminHomeTitle)
      .should("contain", userName);
  },

  validateAdminWelcomeMessage(expectedAdminHomeMessage) {
    cy.get(selectors.welcomeAdminMessage, { timeout: 10000 }).should(
      "contain",
      expectedAdminHomeMessage,
    );
  },
};

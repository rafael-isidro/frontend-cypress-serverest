import { validationData } from "../../data/constants/validationData";

const selectors = {
  welcomeTitle: ".jumbotron h1",
  welcomeAdminMessage: ".jumbotron p.lead",
};

export const homePage = {
  visit() {
    cy.visit("/");
  },

  verifyWelcomeTitle() {
    cy.get(selectors.welcomeTitle, { timeout: 10000 }).should(
      "contain",
      validationData.home.expectedHomeTitle,
    );
  },

  verifyAdminWelcomeTitle(userName) {
    cy.get(selectors.welcomeTitle, { timeout: 10000 })
      .should("contain", validationData.home.expectedAdminHomeTitle)
      .should("contain", userName);
  },

  verifyAdminWelcomeMessage() {
    cy.get(selectors.welcomeAdminMessage, { timeout: 10000 }).should(
      "contain",
      validationData.home.expectedAdminHomeMessage,
    );
  },
};

const selectors = {
  nameInput: '[data-testid="nome"]',
  emailInput: '[data-testid="email"]',
  passwordInput: '[data-testid="password"]',
  adminCheckbox: '[data-testid="checkbox"]',
  registerButton: '[data-testid="cadastrar"]',
  successMessage: "a.alert-link",
};

export const registerPage = {
  visit() {
    cy.visit("/cadastrarusuarios");
  },

  fillAndSubmitRegister(name, email, password, isAdmin = false) {
    cy.get(selectors.nameInput).type(name);
    cy.get(selectors.emailInput).type(email);
    cy.get(selectors.passwordInput).type(password, { log: false });

    if (isAdmin) {
      cy.get(selectors.adminCheckbox).check();
    }

    cy.get(selectors.registerButton).click();
  },

  verifySuccessMessage() {
    cy.get(selectors.successMessage)
      .should("be.visible")
      .and("contain", "Cadastro realizado com sucesso");
  },
};

const selectors = {
  nameInput: '[data-testid="nome"]',
  emailInput: '[data-testid="email"]',
  passwordInput: '[data-testid="password"]',
  adminCheckbox: '[data-testid="checkbox"]',
  registerButton: '[data-testid="cadastrar"]',
  successMessage: "a.alert-link",
  errorMessage: "#root > div > div > form > div.alert.alert-secondary.alert-dismissible > span",
};

export const registerPage = {
  visit() {
    cy.visit("/cadastrarusuarios");
  },

  fillRegisterFields(user) {
    this.fillName(user?.name);
    this.fillEmail(user?.email);
    this.fillPassword(user?.password);
  },

  fillName(name) {
    if (name) {
      cy.get(selectors.nameInput).type(name);
    }
  },

  fillEmail(email) {
    if (email) {
      cy.get(selectors.emailInput).type(email);
    }
  },

  fillPassword(password) {
    if (password) {
      cy.get(selectors.passwordInput).type(password, { log: false });
    }
  },

  checkAdmin() {
    cy.get(selectors.adminCheckbox).check();
  },

  fillAndSubmitRegister(user) {
    this.fillRegisterFields(user);
    this.clickRegister();
  },

  fillAndSubmitAdminRegister(user) {
    this.fillRegisterFields(user);
    this.checkAdmin();
    this.clickRegister();
  },

  clickRegister() {
    cy.get(selectors.registerButton).click();
  },

  verifySuccessMessage() {
    cy.get(selectors.successMessage)
      .should("be.visible")
      .and("contain", "Cadastro realizado com sucesso");
  },

  validateErrorMessage(expectedMessage) {
    cy.get(selectors.errorMessage)
      .should("be.visible")
      .and("contain", expectedMessage);
  },

  validateErrorMessageNotExists(message) {
    cy.get(selectors.errorMessage).should("not.contain", message);
  },

  verifyPasswordIsMasked() {
    cy.get(selectors.passwordInput)
      .should("have.attr", "type")
      .and("equal", "password");
  },

  verifyPasswordFieldType() {
    cy.get(selectors.passwordInput).should("have.attr", "type", "password");
  },
};

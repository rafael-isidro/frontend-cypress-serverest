import { registerPage } from "../support/pages/RegisterPage";
import { homePage } from "../support/pages/HomePage";
import { userFactory } from "../data/factory/userDataFactory";
import { validationData } from "../data/constants/validationData";

describe("Cadastro de Usuário", () => {
  beforeEach(() => {
    registerPage.visit();
  });

  describe("Cenários Positivos", () => {
    it("CT01 - Deve cadastrar usuário comum com dados válidos", () => {
      const validUserData = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(validUserData);

      homePage.verifyWelcomeTitle();
    });

    it("CT02 - Deve Cadastrar Usuário Administrador com Dados Válidos", () => {
      const validUserData = userFactory.generateValidUser();

      registerPage.fillAndSubmitAdminRegister(validUserData);

      homePage.verifyAdminWelcomeTitle(validUserData.name);
      homePage.verifyAdminWelcomeMessage();
    });
  });
  describe("Validação de Regras de Negócio", () => {
    it("CT03 - Tentar cadastrar usuário com nome já cadastrado (RN01)", () => {
      const firstUser = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(firstUser);
      registerPage.verifySuccessMessage();
      homePage.verifyWelcomeTitle();

      registerPage.visit();
      const duplicateNameUser = userFactory.generateUserWithExistentName(firstUser.name);
      
      registerPage.fillAndSubmitRegister(duplicateNameUser);
      registerPage.validateErrorMessage(validationData.register.invalidName);
    });

    it("CT04 - Tentar cadastrar usuário com email já cadastrado (RN02)", () => {
      const firstUser = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(firstUser);
      registerPage.verifySuccessMessage();
      homePage.verifyWelcomeTitle();

      registerPage.visit();
      const duplicateEmailUser = userFactory.generateUserWithExistentEmail(firstUser.email);
      
      registerPage.fillAndSubmitRegister(duplicateEmailUser);
      registerPage.validateErrorMessage(validationData.register.emailAlreadyExists);
    });
  });
  describe("Validação de Campos", () => {
    it("CT05 - Tentar cadastrar usuário com email inválido (RN02)", () => {
      const invalidEmailUser = userFactory.generateUserWithInvalidEmail();

      registerPage.fillAndSubmitRegister(invalidEmailUser);
      registerPage.validateErrorMessage(validationData.register.invalidEmail);
    });

    it("CT06 - Tentar cadastrar usuário deixando nome em branco", () => {
      const blankNameUser = userFactory.generateUserWithBlankName();

      registerPage.fillAndSubmitRegister(blankNameUser);
      registerPage.validateErrorMessage(validationData.register.requiredName);
    });

    it("CT07 - Tentar cadastrar usuário com nome inválido", () => {
      const invalidNameUser = userFactory.generateUserWithInvalidName();

      registerPage.fillAndSubmitRegister(invalidNameUser);
      registerPage.validateErrorMessage(validationData.register.invalidName);
    });

    it("CT08 - Tentar cadastrar usuário deixando email em branco", () => {
      const blankEmailUser = userFactory.generateUserWithBlankEmail();

      registerPage.fillAndSubmitRegister(blankEmailUser);
      registerPage.validateErrorMessage(validationData.register.requiredEmail);
    });

    it("CT09 - Tentar cadastrar usuário deixando senha em branco", () => {
      const blankPasswordUser = userFactory.generateUserWithBlankPassword();

      registerPage.fillAndSubmitRegister(blankPasswordUser);
      registerPage.validateErrorMessage(validationData.register.requiredPassword);
    });

    it("CT10 - Tentar cadastrar usuário com campos em branco", () => {
      registerPage.clickRegister();

      registerPage.validateErrorMessage(validationData.register.requiredName);
      registerPage.validateErrorMessage(validationData.register.requiredEmail);
      registerPage.validateErrorMessage(validationData.register.requiredPassword);
    });

    it("CT11 - Validar que mensagem de nome obrigatório desaparece após preenchimento de campo", () => {
      const blankNameUser = userFactory.generateUserWithBlankName();

      registerPage.fillAndSubmitRegister(blankNameUser);
      registerPage.validateErrorMessage(validationData.register.requiredName);

      registerPage.fillName(blankNameUser.name);
      registerPage.validateErrorMessageNotExists(validationData.register.requiredName);
    });

    it("CT12 - Validar que campo senha exibe caracteres mascarados", () => {
      const validUser = userFactory.generateValidUser();

      registerPage.fillPassword(validUser.password);
      registerPage.verifyPasswordIsMasked();
      registerPage.verifyPasswordFieldType();
    });

    it("CT13 - Tentar cadastrar usuário com senha fraca", () => {
      const weakPasswordUser = userFactory.generateUserWithWeakPassword();

      registerPage.fillAndSubmitRegister(weakPasswordUser);
      registerPage.validateErrorMessage(validationData.register.weakPassword);
    });
  });
});

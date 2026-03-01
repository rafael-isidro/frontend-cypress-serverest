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

      homePage.validateWelcomeTitle(validationData.home.expectedHomeTitle);
    });

    it("CT02 - Deve Cadastrar Usuário Administrador com Dados Válidos", () => {
      const validUserData = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(validUserData, { isAdmin: true });

      homePage.validateAdminWelcomeTitle(validUserData.name, validationData.home.expectedAdminHomeTitle);
      homePage.validateAdminWelcomeMessage(validationData.home.expectedAdminHomeMessage);
    });
  });
  describe("Validação de Regras de Negócio", () => {
    it("CT03 - Tentar cadastrar usuário com nome já cadastrado (RN01)", () => {
      const firstUser = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(firstUser);
      registerPage.validateSuccessMessage(validationData.register.userRegistered);
      homePage.validateWelcomeTitle(validationData.home.expectedHomeTitle);

      registerPage.visit();
      const duplicateNameUser = userFactory.generateUserWithExistentName(firstUser.name);
      
      registerPage.fillAndSubmitRegister(duplicateNameUser);
      registerPage.validateErrorMessage(validationData.register.invalidName);
    });

    it("CT04 - Tentar cadastrar usuário com email já cadastrado (RN02)", () => {
      const firstUser = userFactory.generateValidUser();

      registerPage.fillAndSubmitRegister(firstUser);
      registerPage.validateSuccessMessage(validationData.register.userRegistered);
      homePage.validateWelcomeTitle(validationData.home.expectedHomeTitle);

      registerPage.visit();
      const duplicateEmailUser = userFactory.generateUserWithExistentEmail(firstUser.email);
      
      registerPage.fillAndSubmitRegister(duplicateEmailUser);
      registerPage.validateErrorMessage(validationData.register.emailAlreadyExists);
    });

    it("CT05 - Tentar cadastrar usuário com email inválido (RN02)", () => {
      const invalidEmailUser = userFactory.generateUserWithInvalidEmail();

      registerPage.fillAndSubmitRegister(invalidEmailUser);
      registerPage.validateErrorMessage(validationData.register.invalidEmail);
    });
  });
  describe("Validação de Campos", () => {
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
    });

    it("CT13 - Tentar cadastrar usuário com senha fraca", () => {
      const weakPasswordUser = userFactory.generateUserWithWeakPassword();

      registerPage.fillAndSubmitRegister(weakPasswordUser);
      registerPage.validateErrorMessage(validationData.register.weakPassword);
    });

    it("CT14 - Tentar cadastrar usuário com nome menor que 3 caracteres", () => {
      const shortNameUser = userFactory.generateUserWithNameTooShort();

      registerPage.fillAndSubmitRegister(shortNameUser);
      registerPage.validateErrorMessage(validationData.register.nameTooShort);
    });

    it("CT15 - Tentar cadastrar usuário com nome maior que 120 caracteres", () => {
      const longNameUser = userFactory.generateUserWithNameTooLong();

      registerPage.fillAndSubmitRegister(longNameUser);
      registerPage.validateErrorMessage(validationData.register.nameTooLong);
    });

    it("CT16 - Tentar cadastrar usuário com senha maior que 100 caracteres", () => {
      const longPasswordUser = userFactory.generateUserWithPasswordTooLong();

      registerPage.fillAndSubmitRegister(longPasswordUser);
      registerPage.validateErrorMessage(validationData.register.passwordTooLong);
    });
  });
});

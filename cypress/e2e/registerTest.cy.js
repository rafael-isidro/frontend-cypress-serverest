import { registerPage } from "../support/pages/RegisterPage";
import { homePage } from "../support/pages/HomePage";
import { generateValidUser } from "../data/factory/userDataFactory";

describe("Cadastro de Usuário", () => {
  beforeEach(() => {
    registerPage.visit();
  });

  it("CT01 - Deve cadastrar usuário comum com dados válidos", () => {
    const validUserData = generateValidUser();

    registerPage.fillAndSubmitRegister(
      validUserData.name,
      validUserData.email,
      validUserData.password,
    );

    homePage.verifyWelcomeTitle();
  });

  it("CT02 - Deve Cadastrar Usuário Administrador com Dados Válidos", () => {
    const validUserData = generateValidUser();

    registerPage.fillAndSubmitRegister(
      validUserData.name,
      validUserData.email,
      validUserData.password,
      true,
    );

    homePage.verifyAdminWelcomeTitle(validUserData.name);
    homePage.verifyAdminWelcomeMessage();
  });
});

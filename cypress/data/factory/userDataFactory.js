import { faker } from "@faker-js/faker";

export const userFactory = {
  generateValidUser() {
    return {
      name: faker.person.fullName(),
      email: faker.internet.email().toLowerCase(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithCustomData(customData = {}) {
    return {
      name: customData.name || faker.person.fullName(),
      email: customData.email || faker.internet.email().toLowerCase(),
      password: customData.password || faker.internet.password({ length: 12 }),
    };
  },

  generateUserWithExistentName(existingName) {
    return {
      name: existingName,
      email: faker.internet.email().toLowerCase(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithExistentEmail(existingEmail) {
    return {
      name: faker.person.fullName(),
      email: existingEmail,
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithInvalidEmail() {
    return {
      name: faker.person.fullName(),
      email: faker.name.firstName().toLowerCase() + "@invalidocom",
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithBlankName() {
    return {
      name: "",
      email: faker.internet.email().toLowerCase(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithInvalidName() {
    return {
      name: faker.random.alphaNumeric(10),
      email: faker.internet.email().toLowerCase(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithBlankEmail() {
    return {
      name: faker.person.fullName(),
      email: "",
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithBlankPassword() {
    return {
      name: faker.person.fullName(),
      email: faker.internet.email().toLowerCase(),
      password: "",
    };
  },

  generateUserWithWeakPassword() {
    return {
      name: faker.person.fullName(),
      email: faker.internet.email().toLowerCase(),
      password: faker.internet.password({ length: 3 }),
    };
  },
};

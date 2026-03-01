import { faker } from "@faker-js/faker";

const generateTimestampEmail = () => {
  const timestamp = Date.now();
  return `user.${timestamp}@teste.com`;
};

export const userFactory = {
  generateValidUser() {
    return {
      name: faker.person.fullName(),
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithExistentName(existingName) {
    return {
      name: existingName,
      email: generateTimestampEmail(),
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
      email: `email.${Date.now()}@invalidocom`,
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithBlankName() {
    return {
      name: "",
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithInvalidName() {
    return {
      name: faker.string.symbol(5),
      email: generateTimestampEmail(),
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
      email: generateTimestampEmail(),
      password: "",
    };
  },

  generateUserWithWeakPassword() {
    return {
      name: faker.person.fullName(),
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 3 }),
    };
  },

  generateUserWithNameTooShort() {
    return {
      name: faker.lorem.word({ length: { min: 1, max: 2 } }),
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithNameTooLong() {
    return {
      name: faker.string.alpha({ length: 121 }),
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 8 }),
    };
  },

  generateUserWithPasswordTooLong() {
    return {
      name: faker.person.fullName(),
      email: generateTimestampEmail(),
      password: faker.internet.password({ length: 101 }),
    };
  },
};

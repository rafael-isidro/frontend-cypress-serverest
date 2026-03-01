import { faker } from "@faker-js/faker";

export const generateValidUser = () => {
  return {
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    password: faker.internet.password({ length: 12 }),
  };
};

export const generateUserWithCustomData = (customData = {}) => {
  return {
    name: customData.name || faker.person.fullName(),
    email: customData.email || faker.internet.email().toLowerCase(),
    password: customData.password || faker.internet.password({ length: 12 }),
  };
};

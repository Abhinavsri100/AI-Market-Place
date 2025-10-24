/** @format */

module.exports = {
  testEnvironment: "node",
  setupFilesAfterEnv: ["<rootDir>/src/__tests__/setup.js"],
  testMatch: ["**/__tests__/**/*.test.js"], // looks for any *.test.js inside __tests__
};

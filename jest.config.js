/** @type {import('jest').Config} */

const config = {
  extensionsToTreatAsEsm: [".ts"],
  moduleNameMapper: {
    "^(\\.{1,2}/.*)\\.js$": "$1"
  },
  preset: "ts-jest/presets/default-esm",
  roots: ["<rootDir>/packages"],
  testEnvironment: "node",
  testMatch: ["**/*.test.ts"],
  transform: {
    "^.+\\.ts$": ["ts-jest", {
      useESM: true
    }]
  }
};

export default config;

// /** @type {import('jest').Config} */

// const config = {
//   extensionsToTreatAsEsm: [".ts"],
//   preset: "ts-jest/presets/default-esm",
//   roots: ["<rootDir>/test"],
//   testEnvironment: "node",

//   testMatch: [
//     "<rootDir>/src/**/*.spec.{mjs,cjs,js,jsx,ts,tsx}",
//     "<rootDir>/src/**/*.test.{mjs,cjs,js,jsx,ts,tsx}",
//     "<rootDir>/src/**/__tests__/*.{mjs,cjs,js,jsx,ts,tsx}"
//   ],
//   transform: {}
// };

// export default config;

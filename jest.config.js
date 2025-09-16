
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: [
    '**/__tests__/**/*.ts',
    '**/?(*.)+(spec|test).ts'
  ],
  transform: {
    '^.+\\.ts$': 'ts-jest'
  },
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/*.d.ts',
    '!src/**/*.test.ts',
    '!src/**/*.spec.ts'
  ],
  coverageDirectory: 'coverage',
  coverageReporters: [
    'text',
    'lcov',
    'html'
  ],
  moduleNameMapping: {
    '^@datos/(.*)$': '<rootDir>/src/datos/$1',
    '^@negocio/(.*)$': '<rootDir>/src/negocio/$1',
    '^@presentacion/(.*)$': '<rootDir>/src/presentacion/$1',
    '^@config/(.*)$': '<rootDir>/src/config/$1'
  }
};
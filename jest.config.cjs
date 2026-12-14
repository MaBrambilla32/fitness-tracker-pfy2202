
module.exports = {
  testEnvironment: 'jsdom',
  testEnvironmentOptions: {
    customExportConditions: ['node', 'node-addons']
  },
  setupFiles: ['<rootDir>/src/polyfills.cjs'],
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest'
  },
  transformIgnorePatterns: [
    '/node_modules/(?!(@mswjs|msw|rettime|until-async)/)'
  ],
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
  collectCoverageFrom: [
    'src/App.jsx',
    'src/components/**/*.{js,jsx}',
    'src/services/**/*.{js,jsx}'
  ],
  coverageThreshold: {
    global: {
      statements: 90,
      functions: 90,
      lines: 90
    }
  },
  testPathIgnorePatterns: ['/node_modules/', '/cypress/']
};

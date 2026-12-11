
module.exports = {
    testEnvironment: 'jest-fixed-jsdom',

    transform: {
        '^.+\\.[jt]sx?$': 'babel-jest',
    },

    setupFilesAfterEnv: [
        '<rootDir>/src/tests/setupTests.js',
    ],

    moduleNameMapper: {
        '\\.(css|scss)$': '<rootDir>/src/tests/styleMock.cjs',
    },

    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/main.jsx',
        '!src/mocks/**',
        '!src/tests/**',
        '!src/**/*.test.{js,jsx}',
    ],

    coverageReporters: [
        'text',
        'html',
    ],

    coverageThreshold: {
        global: {
            statements: 90,
            functions: 90,
            lines: 90,
        },
    },
}

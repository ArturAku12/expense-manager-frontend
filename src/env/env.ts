export const env = {
  production: false,
  apiUrl: 'http://localhost:8080',
  defaultBudget: 1600,
  pagination: {
    defaultPageSize: 10,
    maxPageSize: 50
  },
  expense: {
    maxTags: 10,
    maxTagLength: 30
  },
  logging: {
    enableConsoleLogging: true,
    logLevel: 'debug'
  }
};

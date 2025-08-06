const dotenv = require('dotenv');
dotenv.config();

// Global test setup
beforeAll(async () => {
  console.log('Starting API tests...');
  console.log(`Using API at: ${process.env.API_BASE_URL}`);
});

// Global test teardown
afterAll(async () => {
  console.log('All tests completed');
});

// Add global timeout for all tests
jest.setTimeout(30000);

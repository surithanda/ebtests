# Matrimony Services API Test Suite

This project contains automated tests for the Matrimony Services API. The tests are implemented using Jest and Axios for API testing.

## Test Coverage

The test suite covers the following endpoints:

### Phase 1 (Authentication)
- **Registration** (`POST /account/register`)
- **Login** (`POST /auth/login`)
- **OTP Verification** (`POST /auth/verify-otp`)
- **Forgot Password** (`POST /auth/forgot-password`)
- **Reset Password** (`POST /auth/reset-password`)

## Project Structure

```
ebapi-test/
├── config/
│   └── setup.js            # Test configuration and setup
├── helpers/
│   ├── apiHelper.js        # API request helpers
│   └── testData.js         # Test data generation
├── tests/
│   └── auth/
│       ├── register.test.js # Registration tests
│       ├── login.test.js    # Login tests
│       ├── otp.test.js      # OTP verification tests
│       ├── forgot.test.js   # Forgot password tests
│       └── reset.test.js    # Reset password tests
├── .env                    # Environment variables
├── .env.example            # Example environment variables
├── jest.config.js          # Jest configuration
└── package.json            # Project dependencies and scripts
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` with your API key and other settings

## Running Tests

```bash
# Run all tests (parallel execution)
npm test

# Run tests sequentially in the correct order
npm run test:sequential

# Run specific test suites
npm run test:register    # Registration tests only
npm run test:login       # Login tests only
npm run test:otp         # OTP verification tests only
npm run test:forgot      # Forgot password tests only
npm run test:reset       # Reset password tests only
npm run test:auth        # All authentication tests
```

> **Note:** It's recommended to use `npm run test:sequential` when running the full test suite to ensure tests run in the correct order and maintain state between tests.

## OTP Testing

The tests assume a mocked OTP system for testing. In a real environment, you would need to either:
- Modify the API to accept a known test OTP in test mode
- Access the database to retrieve the actual OTP
- Mock the OTP verification service

## Future Enhancements

Planned test coverage for future phases:
- Profile management
- Account updates
- Photo uploads
- Account details retrieval

## Notes for Developers

- Tests are designed to run sequentially to maintain state between tests
- The test data is generated dynamically using Faker.js
- Test results are stored in the `testStore` object for use across different test files

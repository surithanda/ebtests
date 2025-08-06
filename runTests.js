/**
 * Test Runner for Matrimony Services API Tests
 * 
 * This script runs the tests in a specific order to maintain state between tests.
 * It's useful when tests depend on the results of previous tests.
 */

const { execSync } = require('child_process');
const path = require('path');

// Define the order of test files to run
const testFiles = [
  'tests/auth/register.test.js',
  'tests/auth/login.test.js',
  'tests/auth/otp.test.js',
  'tests/auth/forgot.test.js',
  'tests/auth/reset.test.js'
];

console.log('Starting Matrimony Services API Test Suite...');
console.log('===========================================');

// Run each test file in sequence
let allTestsPassed = true;
for (const testFile of testFiles) {
  const fullPath = path.join(__dirname, testFile);
  console.log(`\nRunning tests in: ${testFile}`);
  console.log('-----------------------------------------');
  
  try {
    // Run Jest for the specific test file
    execSync(`npx jest ${fullPath} --colors`, { stdio: 'inherit' });
    console.log(`✅ Tests in ${testFile} passed successfully.`);
  } catch (error) {
    console.error(`❌ Tests in ${testFile} failed.`);
    allTestsPassed = false;
    // Continue running other tests even if one fails
  }
}

console.log('\n===========================================');
if (allTestsPassed) {
  console.log('✅ All tests passed successfully!');
  process.exit(0);
} else {
  console.error('❌ Some tests failed. Check the output above for details.');
  process.exit(1);
}

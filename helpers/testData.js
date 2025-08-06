const { faker } = require('@faker-js/faker');

// Generate random test data for user registration
const generateUserData = () => {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  // Add timestamp to ensure email uniqueness across runs
  const timestamp = new Date().getTime();
  const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}.${timestamp}@test.com`;
  
  // Generate exactly 10 digits with no formatting
  const cleanPhone = faker.string.numeric(10);
  
  return {
    email,
    password: 'Test@123456', // Using a fixed password for testing
    primary_phone: cleanPhone, // Exactly 10 digits, no formatting
    primary_phone_country: 1, // Integer ID for US
    primary_phone_type: faker.helpers.arrayElement([6, 7, 8]), // Mobile, Office, Home IDs from lookup
    first_name: firstName,
    last_name: lastName,
    middle_name: '', // Optional but included as empty string
    // Ensure users are at least 20 years old for happy path tests
    birth_date: faker.date.birthdate({ min: 20, max: 65, mode: 'age' }).toISOString().split('T')[0],
    gender: faker.helpers.arrayElement([9, 10, 11]), // Male, Female, Other IDs from lookup
    address_line1: faker.location.streetAddress(),
    address_line2: '', // Optional but included as empty string
    city: faker.location.city(),
    // Use only IDs from state_table_data (US and India for example)
    state: faker.helpers.arrayElement([
      // US states (country_id: 1, state_id: 37-87)
      37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,
      // India states (country_id: 14, state_id: 1-36)
      1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36
    ]),
    zip: faker.location.zipCode().toString(), // Ensure zip is a string
    // Country must always be 1 (United States)
    country: 1,
    photo: '', // Optional but included as empty string
    secret_question: '', // Optional but included as empty string
    secret_answer: '' // Optional but included as empty string
  };
};

// Generate credentials for login
const generateLoginCredentials = (email = null, password = null) => {
  return {
    email: email || process.env.TEST_EMAIL || faker.internet.email().toLowerCase(),
    password: password || process.env.TEST_PASSWORD || 'Test@123456'
  };
};

// Store test data between tests
const testStore = {
  userData: null,
  loginResponse: null,
  historyId: null,
  otp: '123456', // Default test OTP (assuming we can mock this)
  token: null
};

module.exports = {
  generateUserData,
  generateLoginCredentials,
  testStore
};

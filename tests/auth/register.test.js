const apiHelper = require('../../helpers/apiHelper');
const { generateUserData, testStore } = require('../../helpers/testData');

describe('Account Registration API', () => {
  // Store successful registration data for duplicate test
  let registeredUserData;
  test('should register a new account successfully', async () => {
    // Generate a new unique user for each run
    const userData = generateUserData();
    
    // Log the request payload
    console.log('Register Request Payload:', JSON.stringify(userData, null, 2));
    
    let response;
    try {
      response = await apiHelper.register(userData);
      
      // Log the full response for debugging
      console.log('Register Response:', {
        status: response.status,
        data: response.data
      });
      
      // Store the user data for future tests
      testStore.userData = userData;
      registeredUserData = userData;
      
      // API returns HTTP 201 status (Created)
      expect(response.status).toBe(201);
      
      // Response has success flag
      expect(response.data.success).toBe(true);
      expect(response.data.message).toBe('Account registered successfully');
      
      // Response data contains an array with account info
      expect(Array.isArray(response.data.data)).toBe(true);
      expect(response.data.data.length).toBeGreaterThan(0);
      
      // First item in data array should have account details
      const result = response.data.data[0];
      expect(result).toHaveProperty('account_id');
      expect(result).toHaveProperty('account_code');
      expect(result).toHaveProperty('email', userData.email);
    } catch (err) {
      if (err.response) {
        console.error('Register Error Response:', {
          status: err.response.status,
          data: err.response.data
        });
      } else {
        console.error('Register Error:', err);
      }
      throw err;
    }
  });

  test('should reject registration with duplicate email', async () => {
    // Skip this test if we don't have registered user data
    if (!registeredUserData) {
      console.warn('Skipping duplicate email test as no user was successfully registered');
      return;
    }
    
    // Create a new user with the same email as the registered user
    const duplicateEmailUser = generateUserData();
    duplicateEmailUser.email = registeredUserData.email;
    
    console.log('Attempting to register with duplicate email:', duplicateEmailUser.email);
    
    try {
      // Try to register with the same email again
      const response = await apiHelper.register(duplicateEmailUser);
      console.log('Duplicate email registration response:', response.data);
      
      // If we get here, the API didn't reject with an error status code
      // Check if the response contains an error message in the data
      expect(Array.isArray(response.data.data)).toBe(true);
      
      const result = response.data.data[0];
      expect(result.status).toBe('fail');
      expect(result.error_code).toBe('45005_DUPLICATE_EMAIL');
      expect(result.error_message).toBe('Email already exists');
    } catch (err) {
      // Handle case where API returns error status code
      if (err.code === 'ECONNREFUSED') {
        console.error('Backend API is not running. Please start the server.');
        throw err;
      }
      
      if (err.response) {
        console.log('Duplicate Email Test - Error Response:', {
          status: err.response.status,
          data: err.response.data
        });
        
        // Check if error response contains the expected structure
        if (err.response.data && Array.isArray(err.response.data.data)) {
          const errorData = err.response.data.data[0];
          expect(errorData.status).toBe('fail');
          expect(errorData.error_code).toBe('45005_DUPLICATE_EMAIL');
          expect(errorData.error_message).toBe('Email already exists');
        } else {
          // If error structure is different, just check for 400 status code
          expect(err.response.status).toBe(400);
        }
      } else {
        // If no response object, fail the test
        throw err;
      }
    }
  });

  test('should reject registration for underage users', async () => {
    // Create a valid user but with an underage birth date
    const underageUserData = generateUserData();
    
    // Set birth date to 19 years old (underage per API validation)
    const today = new Date();
    const underageDate = new Date(today);
    underageDate.setFullYear(today.getFullYear() - 19); // 19 years old
    underageUserData.birth_date = underageDate.toISOString().split('T')[0];
    
    console.log('Attempting to register with underage birth date:', underageUserData.birth_date);
    
    try {
      // Try to register with an underage birth date
      const response = await apiHelper.register(underageUserData);
      console.log('Underage registration response:', response.data);
      
      // If we get here, the API didn't reject with an error status code
      // Check if the response contains an error message in the data
      expect(Array.isArray(response.data.data)).toBe(true);
      
      const result = response.data.data[0];
      expect(result.status).toBe('fail');
      expect(result.error_code).toBe('45008_UNDERAGE');
      expect(result.error_message).toBe('User must be at least 20 years old');
    } catch (err) {
      // Handle case where API returns error status code
      if (err.code === 'ECONNREFUSED') {
        console.error('Backend API is not running. Please start the server.');
        throw err;
      }
      
      if (err.response) {
        console.log('Underage Registration Test - Error Response:', {
          status: err.response.status,
          data: err.response.data
        });
        
        // Check if error response contains the expected structure
        if (err.response.data && Array.isArray(err.response.data.data)) {
          const errorData = err.response.data.data[0];
          expect(errorData.status).toBe('fail');
          expect(errorData.error_code).toBe('45008_UNDERAGE');
          expect(errorData.error_message).toBe('User must be at least 20 years old');
        } else {
          // If error structure is different, just check for 400 status code
          expect(err.response.status).toBe(400);
        }
      } else {
        // If no response object, fail the test
        throw err;
      }
    }
  });

  test('should reject registration with duplicate phone number', async () => {
    // Skip this test if we don't have registered user data
    if (!registeredUserData) {
      console.warn('Skipping duplicate phone test as no user was successfully registered');
      return;
    }
    
    // Create a new user with the same phone number as the registered user
    const duplicatePhoneUser = generateUserData();
    duplicatePhoneUser.primary_phone = registeredUserData.primary_phone;
    
    console.log('Attempting to register with duplicate phone:', duplicatePhoneUser.primary_phone);
    
    try {
      // Try to register with the same phone number again
      const response = await apiHelper.register(duplicatePhoneUser);
      console.log('Duplicate phone registration response:', response.data);
      
      // If we get here, the API didn't reject with an error status code
      // Check if the response contains an error message in the data
      expect(Array.isArray(response.data.data)).toBe(true);
      
      const result = response.data.data[0];
      expect(result.status).toBe('fail');
      expect(result.error_code).toBe('45006_DUPLICATE_PHONE');
      expect(result.error_message).toBe('Primary phone number already exists');
    } catch (err) {
      // Handle case where API returns error status code
      if (err.code === 'ECONNREFUSED') {
        console.error('Backend API is not running. Please start the server.');
        throw err;
      }
      
      if (err.response) {
        console.log('Duplicate Phone Test - Error Response:', {
          status: err.response.status,
          data: err.response.data
        });
        
        // Check if error response contains the expected structure
        if (err.response.data && Array.isArray(err.response.data.data)) {
          const errorData = err.response.data.data[0];
          expect(errorData.status).toBe('fail');
          expect(errorData.error_code).toBe('45006_DUPLICATE_PHONE');
          expect(errorData.error_message).toBe('Primary phone number already exists');
        } else {
          // If error structure is different, just check for 400 status code
          expect(err.response.status).toBe(400);
        }
      } else {
        // If no response object, fail the test
        throw err;
      }
    }
  });
});

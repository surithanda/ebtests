const apiHelper = require('../../helpers/apiHelper');
const { generateLoginCredentials, testStore } = require('../../helpers/testData');

describe('Login API', () => {
  test('should login successfully with valid credentials', async () => {
    // Use the specific email provided by the user with a known password
    const credentials = {
      email: 'deshawn.lueilwitz.1754458326266@test.com',
      password: 'Test@123456'
    };
    
    const response = await apiHelper.login(credentials);
    
    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.message).toContain('OTP sent');
    expect(response.data.user).toHaveProperty('history_id');
    expect(response.data.user).toHaveProperty('account_code');
    expect(response.data.user).toHaveProperty('email');
    
    // Store the history_id for OTP verification test
    if (response.data.user && response.data.user.history_id) {
      testStore.historyId = response.data.user.history_id;
    }
  });

  test('should reject login with invalid email', async () => {
    const invalidCredentials = generateLoginCredentials('invalid@nonexistent.com', 'Test@123456');
    
    const response = await apiHelper.login(invalidCredentials);
    
    expect(response.status).toBe(401);
    expect(response.data.success).toBe(false);
  });

  test('should reject login with invalid password', async () => {
    const invalidCredentials = generateLoginCredentials('deshawn.lueilwitz.1754458326266@test.com', 'WrongPassword123!');
    
    const response = await apiHelper.login(invalidCredentials);
    
    expect(response.status).toBe(401);
    expect(response.data.success).toBe(false);
  });

  test('should reject login with missing required fields', async () => {
    const incompleteCredentials = {
      email: 'deshawn.lueilwitz.1754458326266@test.com'
      // Missing password
    };
    
    const response = await apiHelper.login(incompleteCredentials);
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });
});

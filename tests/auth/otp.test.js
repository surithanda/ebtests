const apiHelper = require('../../helpers/apiHelper');
const { testStore } = require('../../helpers/testData');

describe('OTP Verification API', () => {
  test('should verify OTP successfully', async () => {
    // Note: In a real test, you would need to either:
    // 1. Mock the OTP verification process
    // 2. Have a test mode in the API that accepts a known OTP
    // 3. Access the database to get the actual OTP
    // For this test, we're assuming a mocked OTP '123456'
    
    const response = await apiHelper.verifyOtp(testStore.historyId, testStore.otp);
    
    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.message).toContain('verified successfully');
    expect(response.data).toHaveProperty('token');
    expect(response.data).toHaveProperty('user');
    
    // Store the token for authenticated requests
    if (response.data && response.data.token) {
      testStore.token = response.data.token;
    }
  });

  test('should reject verification with invalid OTP', async () => {
    const response = await apiHelper.verifyOtp(testStore.historyId, 'invalid');
    
    expect(response.status).toBe(401);
    expect(response.data.success).toBe(false);
    expect(response.data.message).toContain('Invalid or expired OTP');
  });

  test('should reject verification with invalid history_id', async () => {
    const response = await apiHelper.verifyOtp(999999, testStore.otp);
    
    expect(response.status).toBe(401);
    expect(response.data.success).toBe(false);
  });

  test('should reject verification with missing required fields', async () => {
    // Missing OTP
    const response = await apiHelper.verifyOtp(testStore.historyId, null);
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });
});

const apiHelper = require('../../helpers/apiHelper');
const { testStore } = require('../../helpers/testData');

describe('Forgot Password API', () => {
  test('should send password reset OTP successfully', async () => {
    const response = await apiHelper.forgotPassword(testStore.userData.email);
    
    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.message).toContain('password reset OTP');
    expect(response.data).toHaveProperty('history_id');
    
    // Store the history_id for reset password test
    if (response.data && response.data.history_id) {
      testStore.resetHistoryId = response.data.history_id;
    }
  });

  test('should handle non-existent email gracefully', async () => {
    // For security reasons, the API should not reveal if an email exists or not
    const response = await apiHelper.forgotPassword('nonexistent@example.com');
    
    expect(response.status).toBe(200);
    // Even for non-existent emails, the API should return success for security
    expect(response.data.success).toBe(true);
  });

  test('should reject request with invalid email format', async () => {
    const response = await apiHelper.forgotPassword('invalid-email');
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });

  test('should reject request with missing email', async () => {
    const response = await apiHelper.forgotPassword(null);
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });
});

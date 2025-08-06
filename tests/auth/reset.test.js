const apiHelper = require('../../helpers/apiHelper');
const { testStore } = require('../../helpers/testData');

describe('Reset Password API', () => {
  test('should reset password successfully with valid OTP', async () => {
    // Note: Similar to OTP verification, in a real test environment, you would need to:
    // 1. Mock the OTP verification process
    // 2. Have a test mode that accepts a known OTP
    // 3. Access the database to get the actual OTP
    
    const newPassword = 'NewTest@123456';
    
    const response = await apiHelper.resetPassword(
      testStore.resetHistoryId,
      testStore.otp,
      newPassword,
      newPassword
    );
    
    expect(response.status).toBe(200);
    expect(response.data.success).toBe(true);
    expect(response.data.message).toContain('reset successful');
    
    // Update the stored password for future tests
    testStore.userData.password = newPassword;
  });

  test('should reject reset with invalid OTP', async () => {
    const newPassword = 'NewTest@654321';
    
    const response = await apiHelper.resetPassword(
      testStore.resetHistoryId,
      'invalid',
      newPassword,
      newPassword
    );
    
    expect(response.status).toBe(401);
    expect(response.data.success).toBe(false);
    expect(response.data.message).toContain('Invalid or expired OTP');
  });

  test('should reject reset with mismatched passwords', async () => {
    const response = await apiHelper.resetPassword(
      testStore.resetHistoryId,
      testStore.otp,
      'NewTest@123456',
      'DifferentPassword@123'
    );
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
    expect(response.data.message).toContain('match');
  });

  test('should reject reset with weak password', async () => {
    const response = await apiHelper.resetPassword(
      testStore.resetHistoryId,
      testStore.otp,
      'weak',
      'weak'
    );
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });

  test('should reject reset with missing required fields', async () => {
    const response = await apiHelper.resetPassword(
      testStore.resetHistoryId,
      testStore.otp,
      null, // Missing new password
      null  // Missing confirm password
    );
    
    expect(response.status).toBe(400);
    expect(response.data.success).toBe(false);
  });
});

const axios = require('axios');

// Create an API client with default configuration
const createApiClient = (token = null) => {
  const headers = {
    'Content-Type': 'application/json',
    'x-api-key': process.env.API_KEY
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return axios.create({
    baseURL: process.env.API_BASE_URL,
    headers,
    validateStatus: null // Return the response regardless of status code
  });
};

// Helper functions for API requests
const apiHelper = {
  // Auth endpoints
  async register(userData) {
    const client = createApiClient();
    return client.post('/api/account/register', userData);
  },

  async login(credentials) {
    const client = createApiClient();
    return client.post('/api/auth/login', credentials);
  },

  async verifyOtp(historyId, otp) {
    const client = createApiClient();
    return client.post('/api/auth/verify-otp', { history_id: historyId, otp });
  },

  async forgotPassword(email) {
    const client = createApiClient();
    return client.post('/api/auth/forgot-password', { email });
  },

  async resetPassword(historyId, otp, newPassword, confirmNewPassword) {
    const client = createApiClient();
    return client.post('/api/auth/reset-password', {
      history_id: historyId,
      otp,
      new_password: newPassword,
      confirm_new_password: confirmNewPassword
    });
  },

  // Helper method to extract error message
  getErrorMessage(error) {
    if (error.response && error.response.data) {
      return error.response.data.message || 'Unknown error occurred';
    }
    return error.message || 'Network error occurred';
  }
};

module.exports = apiHelper;

import axios from 'axios';

// Configure Axios with HttpOnly credentials support
const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for consistent error extraction
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    let message = 'An unexpected error occurred. Please try again.';
    let errorCode = 'UNKNOWN_ERROR';
    let fieldErrors = null;

    if (error.response && error.response.data) {
      const { data } = error.response;
      message = data.message || message;
      errorCode = data.errorCode || errorCode;
      if (data.data && typeof data.data === 'object') {
        fieldErrors = data.data;
      }
    } else if (error.message) {
      message = error.message;
    }

    const customError = new Error(message);
    customError.status = error.response ? error.response.status : 500;
    customError.errorCode = errorCode;
    customError.fieldErrors = fieldErrors;

    return Promise.reject(customError);
  }
);

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};

export const walletService = {
  getWallet: () => api.get('/wallet'),
};

export const transactionService = {
  topUp: (data) => api.post('/transactions/top-up', data),
  transfer: (data) => api.post('/transactions/transfer', data),
  getTransactions: () => api.get('/transactions'),
  getTransactionByReference: (ref) => api.get(`/transactions/${ref}`),
  getDashboardAnalytics: () => api.get('/transactions/dashboard-analytics'),
};

export const userService = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  changePassword: (data) => api.post('/users/change-password', data),
  lookupRecipient: (identifier) => api.get(`/users/recipient-lookup?identifier=${encodeURIComponent(identifier)}`),
};

export default api;

import api from './api';

const login = async (credentials) => {
  try {
    const response = await api.post('/api/auth/login', credentials);
    return response.data; 
  } catch (error) {
    let errorMessage = 'Login failed due to network error.';
    const data = error.response?.data;
    if (data) {
      const extractMessage = (item) => {
        if (Array.isArray(item)) {
          return item.map(extractMessage).join(', ');
        } else if (typeof item === 'object' && item !== null) {
          return item.msg || item.message || Object.values(item).join(', ') || 'Validation error';
        } else {
          return String(item);
        }
      };
      if (Array.isArray(data)) {
        errorMessage = data.map(extractMessage).join(', ');
      } else if (data.message) {
        errorMessage = extractMessage(data.message);
      } else if (data.msg) {
        errorMessage = extractMessage(data.msg);
      } else if (data.errors) {
        errorMessage = extractMessage(data.errors);
      } else {
        errorMessage = extractMessage(data);
      }
    }
    throw errorMessage;
  }
};

const signup = async (userData) => {
  try {
    const response = await api.post('/api/auth/signup', userData);
    return response.data;
  } catch (error) {
    let errorMessage = 'Signup failed due to network error.';
    const data = error.response?.data;
    if (data) {
      const extractMessage = (item) => {
        if (Array.isArray(item)) {
          return item.map(extractMessage).join(', ');
        } else if (typeof item === 'object' && item !== null) {
          return item.msg || item.message || Object.values(item).join(', ') || 'Validation error';
        } else {
          return String(item);
        }
      };
      if (Array.isArray(data)) {
        errorMessage = data.map(extractMessage).join(', ');
      } else if (data.message) {
        errorMessage = extractMessage(data.message);
      } else if (data.msg) {
        errorMessage = extractMessage(data.msg);
      } else if (data.errors) {
        errorMessage = extractMessage(data.errors);
      } else {
        errorMessage = extractMessage(data);
      }
    }
    throw errorMessage;
  }
};

const refreshToken = async () => {
    try {
        const response = await api.post('/api/auth/refresh');
        return response.data.token;
    } catch (error) {
        console.error("Refresh token failed.", error);
        throw error;
    }
};
export default {
  login,
  signup,
  refreshToken,
};
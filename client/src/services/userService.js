import api from './api';

const updateProfile = async (userData) => {
  try {
    const response = await api.put('/api/users/profile', userData);
    return response.data.data;
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to update profile.';
    throw message;
  }
};

const updatePassword = async (passwordData) => {
  try {
    const response = await api.put('/api/users/password', passwordData);
    return response.data.message || 'Password updated successfully!';
  } catch (error) {
    const message = error.response?.data?.message || 'Failed to update password. Check your current password.';
    throw message;
  }
};
export default {
  updateProfile,
  updatePassword,
};
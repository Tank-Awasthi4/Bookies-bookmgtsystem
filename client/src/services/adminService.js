import api from './api';

const createBook = async (formData) => {
  try {
    const response = await api.post('/api/books', formData);
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to create book.';
  }
};

const updateBook = async (id, formData) => {
  try {
    const response = await api.put(`/api/books/${id}`, formData);
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to update book.';
  }
};

const getAllBooks = async () => {
  try {
    const response = await api.get('/api/books');
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch books.';
  }
};

const deleteBook = async (id) => {
  try {
    const response = await api.delete(`/api/books/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to delete book.';
  }
};

const getPendingReviews = async () => {
  try {
    const response = await api.get('/api/reviews/pending');
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch pending reviews.';
  }
};

const approveReview = async (id) => {
  try {
    const response = await api.put(`/api/reviews/${id}/approve`);
    return response.data.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to approve review.';
  }
};

const deleteReview = async (id) => {
  try {
    const response = await api.delete(`/api/reviews/${id}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.message || 'Failed to delete review.';
  }
};

const getAllUsers = async () => {
  try {
    const response = await api.get('/api/users');
    return response.data.data || response.data; 
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch users.';
  }
};

const getAllBorrowings = async () => {
  try {
    const response = await api.get('/api/borrowings');
    return response.data.data || response.data; 
  } catch (error) {
    throw error.response?.data?.message || 'Failed to fetch borrowings.';
  }
};
export default {
  createBook,
  updateBook,
  getAllBooks,
  deleteBook,
  getPendingReviews,
  approveReview,
  deleteReview,
  getAllUsers,
  getAllBorrowings,

  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/api/users/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete user.';
    }
  },
 
  deleteBorrowing: async (id) => {
    try {
      const response = await api.delete(`/api/borrowings/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete borrowing.';
    }
  },
};

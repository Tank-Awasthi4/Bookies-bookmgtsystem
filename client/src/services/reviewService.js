
import api from "./api";

const getReviewsByBookId = async (bookId) => {
  try {
    const response = await api.get(`/api/reviews/books/${bookId}`);
    console.log(response.data)
    return response.data.data;
  } catch (error) {
    const message = error.response?.data?.message || "Failed to fetch reviews.";
    throw new Error(message);
  }
};

const addReview = async (bookId, reviewData) => {
  try {
    const response = await api.post('/api/reviews', { bookId, ...reviewData });
    return response.data.data;
  } catch (error) {
    const message = error.response?.data?.message || "Failed to submit review.";
    throw new Error(message);
  }
};

const getUserReviewForBook = async (bookId) => {
  try {
    const response = await api.get(`/api/reviews/user/${bookId}`);
    return response.data.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || "Failed to fetch user review.");
  }
};

const updateReview = async (reviewId, reviewData) => {
  try {
    const response = await api.put(`/api/reviews/${reviewId}`, reviewData);
    return response.data.data;
  } catch (error) {
    const message = error.response?.data?.message || "Failed to update review.";
    throw new Error(message);
  }
};

const deleteReview = async (reviewId) => {
  try {
    const response = await api.delete(`/api/reviews/${reviewId}`);
    return response.data;
  } catch (error) {
    const message = error.response?.data?.message || "Failed to delete review.";
    throw new Error(message);
  }
};
export default {
  getReviewsByBookId,
  addReview,
  getUserReviewForBook,
  updateReview,
  deleteReview,
};
